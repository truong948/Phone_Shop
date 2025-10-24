// Cart controller with business logic
// Handles HTTP requests for cart operations
import { CartModel } from '../models/cartModel.js';
import { z } from 'zod';

// Validation schemas
const addToCartSchema = z.object({
    productId: z.number().int().positive('Product ID must be positive'),
    qty: z.number().int().positive('Quantity must be positive'),
    addons: z.object({
        warranty: z.boolean().optional(),
        packaging: z.boolean().optional(),
        warrantyType: z.string().optional(),
        packagingType: z.string().optional()
    }).optional()
});

export class CartController {
    /**
     * Get cart contents
     */
    static async getCart(req, res) {
        try {
            const cartItems = CartModel.getCart();
            const totals = CartModel.getCartTotal();

            res.json({
                success: true,
                data: {
                    items: cartItems,
                    totals
                }
            });
        } catch (error) {
            console.error('Error getting cart:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to retrieve cart'
            });
        }
    }

    /**
     * Add item to cart
     */
    static async addToCart(req, res) {
        try {
            // Validate input
            const validatedData = addToCartSchema.parse(req.body);

            // Convert addons to JSON string for storage
            const selectedAddons = validatedData.addons ? JSON.stringify(validatedData.addons) : '';

            const cartItem = CartModel.addItem({
                productId: validatedData.productId,
                qty: validatedData.qty,
                selectedAddons
            });

            res.status(201).json({
                success: true,
                data: cartItem,
                message: 'Item added to cart successfully'
            });
        } catch (error) {
            console.error('Error adding to cart:', error);

            if (error.name === 'ZodError') {
                return res.status(400).json({
                    success: false,
                    error: 'Validation error',
                    details: error.errors
                });
            }

            if (error.message === 'Product not found') {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }

            res.status(500).json({
                success: false,
                error: 'Failed to add item to cart'
            });
        }
    }

    /**
     * Update cart item
     */
    static async updateCartItem(req, res) {
        try {
            const { itemId } = req.params;
            const { qty, addons } = req.body;

            const updateData = {};
            if (qty !== undefined) updateData.qty = qty;
            if (addons !== undefined) updateData.selectedAddons = JSON.stringify(addons);

            const cartItem = CartModel.updateItem(parseInt(itemId), updateData);

            if (!cartItem) {
                return res.status(404).json({
                    success: false,
                    error: 'Cart item not found'
                });
            }

            res.json({
                success: true,
                data: cartItem,
                message: 'Cart item updated successfully'
            });
        } catch (error) {
            console.error('Error updating cart item:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to update cart item'
            });
        }
    }

    /**
     * Remove item from cart
     */
    static async removeFromCart(req, res) {
        try {
            const { itemId } = req.params;
            const success = CartModel.removeItem(parseInt(itemId));

            if (!success) {
                return res.status(404).json({
                    success: false,
                    error: 'Cart item not found'
                });
            }

            res.json({
                success: true,
                message: 'Item removed from cart successfully'
            });
        } catch (error) {
            console.error('Error removing from cart:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to remove item from cart'
            });
        }
    }

    /**
     * Clear entire cart
     */
    static async clearCart(req, res) {
        try {
            const success = CartModel.clear();

            res.json({
                success: true,
                message: 'Cart cleared successfully'
            });
        } catch (error) {
            console.error('Error clearing cart:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to clear cart'
            });
        }
    }

    /**
     * Get cart totals
     */
    static async getCartTotals(req, res) {
        try {
            const totals = CartModel.getCartTotal();

            res.json({
                success: true,
                data: totals
            });
        } catch (error) {
            console.error('Error getting cart totals:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to retrieve cart totals'
            });
        }
    }
}

