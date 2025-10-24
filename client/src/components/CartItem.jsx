import React, { useState } from 'react'
import { useCart } from '../context/CartContext'

function CartItem({ item }) {
    const { updateCartItem, removeFromCart, formatPrice } = useCart()
    const [loading, setLoading] = useState(false)
    const [qty, setQty] = useState(item.qty)

    const handleQtyChange = async (newQty) => {
        if (newQty < 1) return

        setLoading(true)
        setQty(newQty)

        try {
            const result = await updateCartItem(item.id, { qty: newQty })
            if (!result.success) {
                // Revert on error
                setQty(item.qty)
                alert(result.message)
            }
        } catch (error) {
            setQty(item.qty)
            alert('Có lỗi xảy ra khi cập nhật số lượng')
        } finally {
            setLoading(false)
        }
    }

    const handleRemove = async () => {
        if (window.confirm('Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?')) {
            setLoading(true)
            try {
                const result = await removeFromCart(item.id)
                if (!result.success) {
                    alert(result.message)
                }
            } catch (error) {
                alert('Có lỗi xảy ra khi xóa sản phẩm')
            } finally {
                setLoading(false)
            }
        }
    }

    const parseAddons = (addonsJson) => {
        try {
            return addonsJson ? JSON.parse(addonsJson) : {}
        } catch {
            return {}
        }
    }

    const addons = parseAddons(item.selectedAddons)
    const hasAddons = addons.warranty || addons.packaging

    return (
        <div className="cart-item">
            <div className="row align-items-center">
                <div className="col-md-2">
                    <img
                        src={item.imageUrl || '/placeholder-phone.jpg'}
                        alt={item.name}
                        className="cart-item-image"
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/80x80?text=No+Image'
                        }}
                    />
                </div>

                <div className="col-md-4">
                    <h6 className="mb-1">{item.name}</h6>
                    <small className="text-muted">{item.brand}</small>
                    {hasAddons && (
                        <div className="mt-1">
                            {addons.warranty && (
                                <span className="badge bg-info me-1">Bảo hành mở rộng</span>
                            )}
                            {addons.packaging && (
                                <span className="badge bg-warning">Đóng gói cao cấp</span>
                            )}
                        </div>
                    )}
                </div>

                <div className="col-md-2">
                    <div className="input-group input-group-sm">
                        <button
                            className="btn btn-outline-secondary"
                            type="button"
                            onClick={() => handleQtyChange(qty - 1)}
                            disabled={loading || qty <= 1}
                        >
                            -
                        </button>
                        <input
                            type="number"
                            className="form-control text-center"
                            value={qty}
                            onChange={(e) => setQty(parseInt(e.target.value) || 1)}
                            onBlur={() => handleQtyChange(qty)}
                            min="1"
                            disabled={loading}
                        />
                        <button
                            className="btn btn-outline-secondary"
                            type="button"
                            onClick={() => handleQtyChange(qty + 1)}
                            disabled={loading}
                        >
                            +
                        </button>
                    </div>
                </div>

                <div className="col-md-2">
                    <div className="text-end">
                        <div className="fw-bold price-vnd">
                            {formatPrice(item.price * qty)}
                        </div>
                        <small className="text-muted">
                            {formatPrice(item.price)} × {qty}
                        </small>
                    </div>
                </div>

                <div className="col-md-2">
                    <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={handleRemove}
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="spinner-border spinner-border-sm" role="status"></span>
                        ) : (
                            'Xóa'
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CartItem

