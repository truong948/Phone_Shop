// Product controller with business logic
// Handles HTTP requests for product operations
import { ProductModel } from '../models/productModel.js';
import { NoDiscount } from '../patterns/strategy/NoDiscount.js';
import { PercentDiscount } from '../patterns/strategy/PercentDiscount.js';
import { FixedAmount } from '../patterns/strategy/FixedAmount.js';
import { SeasonalDiscount } from '../patterns/strategy/SeasonalDiscount.js';
import { ProductBase } from '../patterns/decorator/ProductBase.js';
import { WarrantyDecorator } from '../patterns/decorator/WarrantyDecorator.js';
import { PackagingDecorator } from '../patterns/decorator/PackagingDecorator.js';

export class ProductController {
    /**
     * Get all products with pagination and search
     */
    static async getAllProducts(req, res) {
        try {
            const { page = 1, pageSize = 10, search = '', brand = '' } = req.query;

            const result = ProductModel.findAll({
                page: parseInt(page),
                pageSize: parseInt(pageSize),
                search,
                brand
            });

            res.json({
                success: true,
                data: result.products,
                pagination: result.pagination
            });
        } catch (error) {
            console.error('Error getting products:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to retrieve products'
            });
        }
    }

    /**
     * Get product by ID
     */
    static async getProductById(req, res) {
        try {
            const { id } = req.params;
            const product = ProductModel.findById(parseInt(id));

            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }

            res.json({
                success: true,
                data: product
            });
        } catch (error) {
            console.error('Error getting product:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to retrieve product'
            });
        }
    }

    /**
     * Create new product (Admin only)
     */
    static async createProduct(req, res) {
        try {
            const product = ProductModel.create(req.body);

            res.status(201).json({
                success: true,
                data: product,
                message: 'Product created successfully'
            });
        } catch (error) {
            console.error('Error creating product:', error);

            if (error.name === 'ZodError') {
                return res.status(400).json({
                    success: false,
                    error: 'Validation error',
                    details: error.errors
                });
            }

            res.status(500).json({
                success: false,
                error: 'Failed to create product'
            });
        }
    }

    /**
     * Update product (Admin only)
     */
    static async updateProduct(req, res) {
        try {
            const { id } = req.params;
            const product = ProductModel.update(parseInt(id), req.body);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }

            res.json({
                success: true,
                data: product,
                message: 'Product updated successfully'
            });
        } catch (error) {
            console.error('Error updating product:', error);

            if (error.name === 'ZodError') {
                return res.status(400).json({
                    success: false,
                    error: 'Validation error',
                    details: error.errors
                });
            }

            res.status(500).json({
                success: false,
                error: 'Failed to update product'
            });
        }
    }

    /**
     * Delete product (Admin only)
     */
    static async deleteProduct(req, res) {
        try {
            const { id } = req.params;
            const success = ProductModel.remove(parseInt(id));

            if (!success) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }

            res.json({
                success: true,
                message: 'Product deleted successfully'
            });
        } catch (error) {
            console.error('Error deleting product:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to delete product'
            });
        }
    }

    /**
     * Get product pricing with strategy pattern
     */
    static async getProductPricing(req, res) {
        try {
            const { id } = req.params;
            const { strategy = 'none', value = 0 } = req.query;

            const product = ProductModel.findById(parseInt(id));
            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }

            // Pattern: Strategy - Apply pricing strategy
            let pricingStrategy;
            const context = { currentDate: new Date() };

            switch (strategy.toLowerCase()) {
                case 'percent':
                    pricingStrategy = new PercentDiscount(parseFloat(value));
                    break;
                case 'fixed':
                    pricingStrategy = new FixedAmount(parseInt(value));
                    break;
                case 'seasonal':
                    pricingStrategy = new SeasonalDiscount();
                    break;
                default:
                    pricingStrategy = new NoDiscount();
            }

            const result = pricingStrategy.apply(product.price, context);

            res.json({
                success: true,
                data: {
                    product: {
                        id: product.id,
                        name: product.name,
                        brand: product.brand
                    },
                    pricing: result,
                    strategy: pricingStrategy.getName()
                }
            });
        } catch (error) {
            console.error('Error getting product pricing:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to calculate pricing'
            });
        }
    }

    /**
     * Get product with decorator pattern
     */
    static async getProductWithDecorators(req, res) {
        try {
            const { id } = req.params;
            const { warranty = false, packaging = false, warrantyType = 'standard', packagingType = 'standard' } = req.query;

            const product = ProductModel.findById(parseInt(id));
            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }

            // Pattern: Decorator - Apply decorators to product
            let decoratedProduct = new ProductBase(product);

            if (warranty === 'true' || warranty === '1') {
                decoratedProduct = new WarrantyDecorator(decoratedProduct, warrantyType);
            }

            if (packaging === 'true' || packaging === '1') {
                decoratedProduct = new PackagingDecorator(decoratedProduct, packagingType);
            }

            res.json({
                success: true,
                data: decoratedProduct.getDetails()
            });
        } catch (error) {
            console.error('Error getting decorated product:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to apply decorators'
            });
        }
    }

    /**
     * Get all brands
     */
    static async getBrands(req, res) {
        try {
            const brands = ProductModel.getBrands();
            res.json({
                success: true,
                data: brands
            });
        } catch (error) {
            console.error('Error getting brands:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to retrieve brands'
            });
        }
    }

    /**
     * Get product statistics
     */
    static async getProductStats(req, res) {
        try {
            const stats = ProductModel.getStats();
            res.json({
                success: true,
                data: stats
            });
        } catch (error) {
            console.error('Error getting product stats:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to retrieve product statistics'
            });
        }
    }

    /**
     * Bulk delete products
     */
    static async bulkDeleteProducts(req, res) {
        try {
            const { productIds } = req.body;

            if (!Array.isArray(productIds) || productIds.length === 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Product IDs array is required'
                });
            }

            const result = ProductModel.bulkDelete(productIds);

            res.json({
                success: true,
                data: {
                    deletedCount: result.deletedCount,
                    message: `Successfully deleted ${result.deletedCount} products`
                }
            });
        } catch (error) {
            console.error('Error bulk deleting products:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to delete products'
            });
        }
    }

    /**
     * Bulk update products
     */
    static async bulkUpdateProducts(req, res) {
        try {
            const { updates } = req.body;

            if (!Array.isArray(updates) || updates.length === 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Updates array is required'
                });
            }

            const result = ProductModel.bulkUpdate(updates);

            res.json({
                success: true,
                data: {
                    updatedCount: result.updatedCount,
                    message: `Successfully updated ${result.updatedCount} products`
                }
            });
        } catch (error) {
            console.error('Error bulk updating products:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to update products'
            });
        }
    }
}
