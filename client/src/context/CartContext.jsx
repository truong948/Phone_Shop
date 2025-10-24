import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { api } from '../services/api'

// Cart Context for managing shopping cart state
const CartContext = createContext()

// Cart actions
const CART_ACTIONS = {
    LOAD_CART: 'LOAD_CART',
    ADD_TO_CART: 'ADD_TO_CART',
    UPDATE_CART_ITEM: 'UPDATE_CART_ITEM',
    REMOVE_FROM_CART: 'REMOVE_FROM_CART',
    CLEAR_CART: 'CLEAR_CART',
    SET_LOADING: 'SET_LOADING',
    SET_ERROR: 'SET_ERROR'
}

// Cart reducer
function cartReducer(state, action) {
    switch (action.type) {
        case CART_ACTIONS.LOAD_CART:
            return {
                ...state,
                items: action.payload.items,
                totals: action.payload.totals,
                loading: false,
                error: null
            }

        case CART_ACTIONS.ADD_TO_CART:
            return {
                ...state,
                items: action.payload,
                loading: false,
                error: null
            }

        case CART_ACTIONS.UPDATE_CART_ITEM:
            return {
                ...state,
                items: action.payload,
                loading: false,
                error: null
            }

        case CART_ACTIONS.REMOVE_FROM_CART:
            return {
                ...state,
                items: action.payload,
                loading: false,
                error: null
            }

        case CART_ACTIONS.CLEAR_CART:
            return {
                ...state,
                items: [],
                totals: { total: 0, itemCount: 0, itemTypes: 0 },
                loading: false,
                error: null
            }

        case CART_ACTIONS.SET_LOADING:
            return {
                ...state,
                loading: action.payload
            }

        case CART_ACTIONS.SET_ERROR:
            return {
                ...state,
                error: action.payload,
                loading: false
            }

        default:
            return state
    }
}

// Initial state
const initialState = {
    items: [],
    totals: { total: 0, itemCount: 0, itemTypes: 0 },
    loading: false,
    error: null
}

// Cart Provider component
export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState)

    // Load cart on mount
    useEffect(() => {
        loadCart()
    }, [])

    // Load cart from API
    const loadCart = async () => {
        try {
            dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true })
            const response = await api.get('/cart')

            if (response.data.success) {
                dispatch({
                    type: CART_ACTIONS.LOAD_CART,
                    payload: {
                        items: response.data.data.items,
                        totals: response.data.data.totals
                    }
                })
            }
        } catch (error) {
            console.error('Error loading cart:', error)
            dispatch({
                type: CART_ACTIONS.SET_ERROR,
                payload: 'Failed to load cart'
            })
        }
    }

    // Add item to cart
    const addToCart = async (productId, qty = 1, addons = {}) => {
        try {
            dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true })
            const response = await api.post('/cart', {
                productId,
                qty,
                addons
            })

            if (response.data.success) {
                // Reload cart to get updated data
                await loadCart()
                return { success: true, message: 'Item added to cart' }
            }
        } catch (error) {
            console.error('Error adding to cart:', error)
            dispatch({
                type: CART_ACTIONS.SET_ERROR,
                payload: error.response?.data?.error || 'Failed to add item to cart'
            })
            return { success: false, message: error.response?.data?.error || 'Failed to add item to cart' }
        }
    }

    // Update cart item
    const updateCartItem = async (itemId, updates) => {
        try {
            dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true })
            const response = await api.put(`/cart/${itemId}`, updates)

            if (response.data.success) {
                // Reload cart to get updated data
                await loadCart()
                return { success: true, message: 'Cart item updated' }
            }
        } catch (error) {
            console.error('Error updating cart item:', error)
            dispatch({
                type: CART_ACTIONS.SET_ERROR,
                payload: error.response?.data?.error || 'Failed to update cart item'
            })
            return { success: false, message: error.response?.data?.error || 'Failed to update cart item' }
        }
    }

    // Remove item from cart
    const removeFromCart = async (itemId) => {
        try {
            dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true })
            const response = await api.delete(`/cart/${itemId}`)

            if (response.data.success) {
                // Reload cart to get updated data
                await loadCart()
                return { success: true, message: 'Item removed from cart' }
            }
        } catch (error) {
            console.error('Error removing from cart:', error)
            dispatch({
                type: CART_ACTIONS.SET_ERROR,
                payload: error.response?.data?.error || 'Failed to remove item from cart'
            })
            return { success: false, message: error.response?.data?.error || 'Failed to remove item from cart' }
        }
    }

    // Clear entire cart
    const clearCart = async () => {
        try {
            dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true })
            const response = await api.delete('/cart')

            if (response.data.success) {
                dispatch({ type: CART_ACTIONS.CLEAR_CART })
                return { success: true, message: 'Cart cleared' }
            }
        } catch (error) {
            console.error('Error clearing cart:', error)
            dispatch({
                type: CART_ACTIONS.SET_ERROR,
                payload: error.response?.data?.error || 'Failed to clear cart'
            })
            return { success: false, message: error.response?.data?.error || 'Failed to clear cart' }
        }
    }

    // Format price in VND
    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    const value = {
        ...state,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
        loadCart,
        formatPrice
    }

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

// Custom hook to use cart context
export function useCart() {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}

