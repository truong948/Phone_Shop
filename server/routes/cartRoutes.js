// Cart routes
// Defines all cart-related API endpoints
import { Router } from 'express';
import { CartController } from '../controllers/cartController.js';

const router = Router();

// GET /api/cart - Get cart contents
router.get('/', CartController.getCart);

// GET /api/cart/totals - Get cart totals
router.get('/totals', CartController.getCartTotals);

// POST /api/cart - Add item to cart
router.post('/', CartController.addToCart);

// PUT /api/cart/:itemId - Update cart item
router.put('/:itemId', CartController.updateCartItem);

// DELETE /api/cart/:itemId - Remove item from cart
router.delete('/:itemId', CartController.removeFromCart);

// DELETE /api/cart - Clear entire cart
router.delete('/', CartController.clearCart);

export default router;

