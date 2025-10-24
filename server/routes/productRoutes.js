// Product routes
// Defines all product-related API endpoints
import { Router } from 'express';
import { ProductController } from '../controllers/productController.js';

const router = Router();

// GET /api/products - Get all products with pagination and search
router.get('/', ProductController.getAllProducts);

// GET /api/products/brands - Get all unique brands
router.get('/brands', ProductController.getBrands);

// GET /api/products/:id - Get product by ID
router.get('/:id', ProductController.getProductById);

// GET /api/products/:id/pricing - Get product pricing with strategy
router.get('/:id/pricing', ProductController.getProductPricing);

// GET /api/products/:id/decorate - Get product with decorators
router.get('/:id/decorate', ProductController.getProductWithDecorators);

// POST /api/products - Create new product (Admin)
router.post('/', ProductController.createProduct);

// PUT /api/products/:id - Update product (Admin)
router.put('/:id', ProductController.updateProduct);

// DELETE /api/products/:id - Delete product (Admin)
router.delete('/:id', ProductController.deleteProduct);

// GET /api/products/stats - Get product statistics
router.get('/stats', ProductController.getProductStats);

// POST /api/products/bulk-delete - Bulk delete products
router.post('/bulk-delete', ProductController.bulkDeleteProducts);

// POST /api/products/bulk-update - Bulk update products
router.post('/bulk-update', ProductController.bulkUpdateProducts);

export default router;
