// Product model with repository pattern
// Handles all database operations for products
import { getDB } from '../config/db.js';
import { z } from 'zod';

// Validation schemas
const productSchema = z.object({
    name: z.string().min(1, 'Product name is required'),
    brand: z.string().min(1, 'Brand is required'),
    price: z.number().int().positive('Price must be a positive integer'),
    description: z.string().optional(),
    imageUrl: z.string().url().optional().or(z.literal(''))
});

const updateProductSchema = productSchema.partial();

export class ProductModel {
    /**
     * Get all products with pagination and search
     * @param {Object} options - Query options
     * @returns {Object} Products and pagination info
     */
    static findAll(options = {}) {
        const db = getDB();
        const {
            page = 1,
            pageSize = 10,
            search = '',
            brand = ''
        } = options;

        const offset = (page - 1) * pageSize;
        let whereClause = 'WHERE 1=1';
        const params = [];

        if (search) {
            whereClause += ' AND (name LIKE ? OR brand LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        if (brand) {
            whereClause += ' AND brand = ?';
            params.push(brand);
        }

        // Get total count
        const countQuery = `SELECT COUNT(*) as total FROM products ${whereClause}`;
        const countResult = db.prepare(countQuery).get(...params);
        const total = countResult.total;

        // Get products
        const query = `
      SELECT * FROM products 
      ${whereClause}
      ORDER BY createdAt DESC 
      LIMIT ? OFFSET ?
    `;
        const products = db.prepare(query).all(...params, pageSize, offset);

        return {
            products,
            pagination: {
                page,
                pageSize,
                total,
                totalPages: Math.ceil(total / pageSize)
            }
        };
    }

    /**
     * Get product by ID
     * @param {number} id - Product ID
     * @returns {Object|null} Product or null if not found
     */
    static findById(id) {
        const db = getDB();
        const query = 'SELECT * FROM products WHERE id = ?';
        return db.prepare(query).get(id) || null;
    }

    /**
     * Create new product
     * @param {Object} productData - Product data
     * @returns {Object} Created product
     */
    static create(productData) {
        const db = getDB();

        // Validate input
        const validatedData = productSchema.parse(productData);

        const query = `
      INSERT INTO products (name, brand, price, description, imageUrl)
      VALUES (?, ?, ?, ?, ?)
    `;

        const result = db.prepare(query).run(
            validatedData.name,
            validatedData.brand,
            validatedData.price,
            validatedData.description || '',
            validatedData.imageUrl || ''
        );

        return this.findById(result.lastInsertRowid);
    }

    /**
     * Update product
     * @param {number} id - Product ID
     * @param {Object} updateData - Update data
     * @returns {Object|null} Updated product or null if not found
     */
    static update(id, updateData) {
        const db = getDB();

        // Validate input
        const validatedData = updateProductSchema.parse(updateData);

        // Build dynamic query
        const fields = Object.keys(validatedData);
        if (fields.length === 0) {
            return this.findById(id);
        }

        const setClause = fields.map(field => `${field} = ?`).join(', ');
        const query = `UPDATE products SET ${setClause}, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`;

        const values = fields.map(field => validatedData[field]);
        values.push(id);

        const result = db.prepare(query).run(...values);

        if (result.changes === 0) {
            return null;
        }

        return this.findById(id);
    }

    /**
     * Delete product
     * @param {number} id - Product ID
     * @returns {boolean} Success status
     */
    static remove(id) {
        const db = getDB();
        const query = 'DELETE FROM products WHERE id = ?';
        const result = db.prepare(query).run(id);
        return result.changes > 0;
    }

    /**
     * Search products by name or brand
     * @param {string} query - Search query
     * @returns {Array} Matching products
     */
    static search(query) {
        const db = getDB();
        const searchQuery = `
      SELECT * FROM products 
      WHERE name LIKE ? OR brand LIKE ?
      ORDER BY name ASC
    `;
        return db.prepare(searchQuery).all(`%${query}%`, `%${query}%`);
    }

    /**
     * Get all unique brands
     * @returns {Array} List of brands
     */
    static getBrands() {
        const db = getDB();
        const query = 'SELECT DISTINCT brand FROM products ORDER BY brand ASC';
        const result = db.prepare(query).all();
        return result.map(row => row.brand);
    }

    /**
     * Get product statistics
     * @returns {Object} Product statistics
     */
    static getStats() {
        const db = getDB();

        // Total products
        const totalProducts = db.prepare('SELECT COUNT(*) as count FROM products').get().count;

        // Total brands
        const totalBrands = db.prepare('SELECT COUNT(DISTINCT brand) as count FROM products').get().count;

        // Average price
        const avgPrice = db.prepare('SELECT AVG(price) as avg FROM products').get().avg || 0;

        // Price range
        const priceRange = db.prepare('SELECT MIN(price) as min, MAX(price) as max FROM products').get();

        // Products by brand
        const productsByBrand = db.prepare(`
            SELECT brand, COUNT(*) as count 
            FROM products 
            GROUP BY brand 
            ORDER BY count DESC
        `).all();

        return {
            totalProducts,
            totalBrands,
            averagePrice: Math.round(avgPrice),
            priceRange: {
                min: priceRange.min,
                max: priceRange.max
            },
            productsByBrand
        };
    }

    /**
     * Bulk delete products
     * @param {Array} productIds - Array of product IDs to delete
     * @returns {Object} Result with deleted count
     */
    static bulkDelete(productIds) {
        const db = getDB();
        const placeholders = productIds.map(() => '?').join(',');
        const query = `DELETE FROM products WHERE id IN (${placeholders})`;

        const result = db.prepare(query).run(...productIds);

        return {
            deletedCount: result.changes
        };
    }

    /**
     * Bulk update products
     * @param {Array} updates - Array of update objects {id, name, brand, price, description, imageUrl}
     * @returns {Object} Result with updated count
     */
    static bulkUpdate(updates) {
        const db = getDB();
        let updatedCount = 0;

        const updateQuery = `
            UPDATE products 
            SET name = ?, brand = ?, price = ?, description = ?, imageUrl = ?, updatedAt = CURRENT_TIMESTAMP
            WHERE id = ?
        `;

        const updateStmt = db.prepare(updateQuery);

        for (const update of updates) {
            const result = updateStmt.run(
                update.name,
                update.brand,
                update.price,
                update.description,
                update.imageUrl,
                update.id
            );

            if (result.changes > 0) {
                updatedCount++;
            }
        }

        return {
            updatedCount
        };
    }
}
