// Cart model with repository pattern
// Handles all database operations for shopping cart
import { getDB } from '../config/db.js';
import { z } from 'zod';

// Validation schemas
const cartItemSchema = z.object({
    productId: z.number().int().positive('Product ID must be positive'),
    qty: z.number().int().positive('Quantity must be positive'),
    selectedAddons: z.string().optional() // JSON string for addons
});

const updateCartItemSchema = z.object({
    qty: z.number().int().positive('Quantity must be positive').optional(),
    selectedAddons: z.string().optional()
});

export class CartModel {
    /**
     * Get all cart items
     * @returns {Array} Cart items with product details
     */
    static getCart() {
        const db = getDB();
        const query = `
      SELECT 
        ci.id,
        ci.productId,
        ci.qty,
        ci.selectedAddons,
        ci.createdAt,
        p.name,
        p.brand,
        p.price,
        p.description,
        p.imageUrl
      FROM cart_items ci
      JOIN products p ON ci.productId = p.id
      ORDER BY ci.createdAt DESC
    `;
        return db.prepare(query).all();
    }

    /**
     * Add item to cart
     * @param {Object} itemData - Item data
     * @returns {Object} Created cart item
     */
    static addItem(itemData) {
        const db = getDB();

        // Validate input
        const validatedData = cartItemSchema.parse(itemData);

        // Check if product exists
        const product = db.prepare('SELECT id FROM products WHERE id = ?').get(validatedData.productId);
        if (!product) {
            throw new Error('Product not found');
        }

        // Check if item already exists in cart
        const existingItem = db.prepare('SELECT * FROM cart_items WHERE productId = ?').get(validatedData.productId);

        if (existingItem) {
            // Update quantity if item exists
            const updateQuery = 'UPDATE cart_items SET qty = qty + ?, selectedAddons = ? WHERE productId = ?';
            db.prepare(updateQuery).run(validatedData.qty, validatedData.selectedAddons || '', validatedData.productId);
            return this.getCartItem(existingItem.id);
        } else {
            // Add new item
            const query = `
        INSERT INTO cart_items (productId, qty, selectedAddons)
        VALUES (?, ?, ?)
      `;
            const result = db.prepare(query).run(
                validatedData.productId,
                validatedData.qty,
                validatedData.selectedAddons || ''
            );
            return this.getCartItem(result.lastInsertRowid);
        }
    }

    /**
     * Update cart item
     * @param {number} itemId - Cart item ID
     * @param {Object} updateData - Update data
     * @returns {Object|null} Updated cart item or null if not found
     */
    static updateItem(itemId, updateData) {
        const db = getDB();

        // Validate input
        const validatedData = updateCartItemSchema.parse(updateData);

        // Build dynamic query
        const fields = Object.keys(validatedData);
        if (fields.length === 0) {
            return this.getCartItem(itemId);
        }

        const setClause = fields.map(field => `${field} = ?`).join(', ');
        const query = `UPDATE cart_items SET ${setClause} WHERE id = ?`;

        const values = fields.map(field => validatedData[field]);
        values.push(itemId);

        const result = db.prepare(query).run(...values);

        if (result.changes === 0) {
            return null;
        }

        return this.getCartItem(itemId);
    }

    /**
     * Remove item from cart
     * @param {number} itemId - Cart item ID
     * @returns {boolean} Success status
     */
    static removeItem(itemId) {
        const db = getDB();
        const query = 'DELETE FROM cart_items WHERE id = ?';
        const result = db.prepare(query).run(itemId);
        return result.changes > 0;
    }

    /**
     * Clear all cart items
     * @returns {boolean} Success status
     */
    static clear() {
        const db = getDB();
        const query = 'DELETE FROM cart_items';
        const result = db.prepare(query).run();
        return result.changes >= 0;
    }

    /**
     * Get cart item by ID
     * @param {number} itemId - Cart item ID
     * @returns {Object|null} Cart item or null if not found
     */
    static getCartItem(itemId) {
        const db = getDB();
        const query = `
      SELECT 
        ci.id,
        ci.productId,
        ci.qty,
        ci.selectedAddons,
        ci.createdAt,
        p.name,
        p.brand,
        p.price,
        p.description,
        p.imageUrl
      FROM cart_items ci
      JOIN products p ON ci.productId = p.id
      WHERE ci.id = ?
    `;
        return db.prepare(query).get(itemId) || null;
    }

    /**
     * Get cart total
     * @returns {Object} Cart totals
     */
    static getCartTotal() {
        const cartItems = this.getCart();
        let total = 0;
        let itemCount = 0;

        cartItems.forEach(item => {
            total += item.price * item.qty;
            itemCount += item.qty;
        });

        return {
            total,
            itemCount,
            itemTypes: cartItems.length
        };
    }
}

