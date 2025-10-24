import React, { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'
import PriceBadge from '../components/PriceBadge'
import { api } from '../services/api'

function Cart() {
    const { items, totals, loading, error, clearCart, formatPrice } = useCart()
    const [pricingStrategy, setPricingStrategy] = useState('none')
    const [strategyValue, setStrategyValue] = useState(0)
    const [appliedPricing, setAppliedPricing] = useState(null)

    const handleStrategyChange = (strategy, value = 0) => {
        setPricingStrategy(strategy)
        setStrategyValue(value)
        setAppliedPricing(null)
    }

    const applyPricingStrategy = async () => {
        if (pricingStrategy === 'none' || items.length === 0) {
            setAppliedPricing(null)
            return
        }

        try {
            // For demo purposes, apply strategy to first item
            // In a real app, you'd apply to all items or selected items
            const firstItem = items[0]
            const response = await api.get(`/products/${firstItem.productId}/pricing`, {
                params: {
                    strategy: pricingStrategy,
                    value: strategyValue
                }
            })

            if (response.data.success) {
                setAppliedPricing(response.data.data.pricing)
            }
        } catch (error) {
            console.error('Error applying pricing strategy:', error)
        }
    }

    useEffect(() => {
        applyPricingStrategy()
    }, [pricingStrategy, strategyValue, items])

    const handleClearCart = async () => {
        if (window.confirm('Bạn có chắc muốn xóa tất cả sản phẩm khỏi giỏ hàng?')) {
            await clearCart()
        }
    }

    if (loading) {
        return (
            <div className="container py-4">
                <div className="loading-spinner">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container py-4">
                <div className="alert alert-danger" role="alert">
                    <h4 className="alert-heading">Lỗi!</h4>
                    <p>{error}</p>
                </div>
            </div>
        )
    }

    if (items.length === 0) {
        return (
            <div className="container py-4">
                <div className="empty-state">
                    <div className="empty-state-icon">🛒</div>
                    <h3>Giỏ hàng trống</h3>
                    <p>Hãy thêm một số sản phẩm vào giỏ hàng để bắt đầu mua sắm!</p>
                    <a href="/products" className="btn btn-primary">
                        Xem sản phẩm
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="container py-4">
            <div className="row">
                <div className="col-12">
                    <h1 className="mb-4">🛒 Giỏ hàng</h1>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    {/* Cart Items */}
                    <div className="admin-table">
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Sản phẩm trong giỏ ({items.length})</h5>
                            <button
                                className="btn btn-outline-danger btn-sm"
                                onClick={handleClearCart}
                            >
                                Xóa tất cả
                            </button>
                        </div>
                        <div className="card-body p-0">
                            {items.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    {/* Pricing Strategy Demo */}
                    <div className="card mb-4">
                        <div className="card-header">
                            <h5 className="mb-0">Chiến lược định giá</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">Chọn chiến lược:</label>
                                <select
                                    className="form-select"
                                    value={pricingStrategy}
                                    onChange={(e) => handleStrategyChange(e.target.value)}
                                >
                                    <option value="none">Không giảm giá</option>
                                    <option value="percent">Giảm theo phần trăm</option>
                                    <option value="fixed">Giảm số tiền cố định</option>
                                    <option value="seasonal">Giảm theo mùa</option>
                                </select>
                            </div>

                            {(pricingStrategy === 'percent' || pricingStrategy === 'fixed') && (
                                <div className="mb-3">
                                    <label className="form-label">
                                        {pricingStrategy === 'percent' ? 'Phần trăm giảm:' : 'Số tiền giảm (VND):'}
                                    </label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={strategyValue}
                                        onChange={(e) => setStrategyValue(parseFloat(e.target.value) || 0)}
                                        min="0"
                                        max={pricingStrategy === 'percent' ? 100 : undefined}
                                    />
                                </div>
                            )}

                            <button
                                className="btn btn-outline-primary w-100"
                                onClick={applyPricingStrategy}
                            >
                                Áp dụng chiến lược
                            </button>

                            {appliedPricing && (
                                <div className="mt-3 p-3 bg-light rounded">
                                    <h6>Kết quả áp dụng:</h6>
                                    <div className="d-flex justify-content-between">
                                        <span>Giá gốc:</span>
                                        <span className="text-decoration-line-through">
                                            {formatPrice(appliedPricing.breakdown.originalPrice)}
                                        </span>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <span>Giảm giá:</span>
                                        <span className="text-danger">
                                            -{formatPrice(appliedPricing.breakdown.discount)}
                                        </span>
                                    </div>
                                    <hr />
                                    <div className="d-flex justify-content-between fw-bold">
                                        <span>Giá cuối:</span>
                                        <span className="text-success">
                                            {formatPrice(appliedPricing.finalPrice)}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Cart Summary */}
                    <div className="cart-total">
                        <h5 className="mb-3">Tổng kết đơn hàng</h5>

                        <div className="d-flex justify-content-between mb-2">
                            <span>Số lượng sản phẩm:</span>
                            <span>{totals.itemCount}</span>
                        </div>

                        <div className="d-flex justify-content-between mb-2">
                            <span>Loại sản phẩm:</span>
                            <span>{totals.itemTypes}</span>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between fw-bold fs-5">
                            <span>Tổng cộng:</span>
                            <span className="price-vnd">{formatPrice(totals.total)}</span>
                        </div>

                        <button className="btn btn-success w-100 mt-3" disabled>
                            Thanh toán (Demo)
                        </button>

                        <small className="text-muted d-block mt-2 text-center">
                            Tính năng thanh toán đang được phát triển
                        </small>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart

