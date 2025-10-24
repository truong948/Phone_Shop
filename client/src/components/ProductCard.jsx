import React, { useState } from 'react'
import { useCart } from '../context/CartContext'

function ProductCard({ product, showAddons = false }) {
    const { addToCart, formatPrice } = useCart()
    const [loading, setLoading] = useState(false)
    const [addons, setAddons] = useState({
        warranty: false,
        packaging: false,
        warrantyType: 'standard',
        packagingType: 'standard'
    })

    const handleAddToCart = async () => {
        setLoading(true)
        try {
            const result = await addToCart(product.id, 1, addons)
            if (result.success) {
                // Show success message (you could use a toast library here)
                alert('Đã thêm vào giỏ hàng!')
            } else {
                alert(result.message)
            }
        } catch (error) {
            alert('Có lỗi xảy ra khi thêm vào giỏ hàng')
        } finally {
            setLoading(false)
        }
    }

    const handleAddonChange = (addonType, value) => {
        setAddons(prev => ({
            ...prev,
            [addonType]: value
        }))
    }

    return (
        <div className="card product-card h-100">
            <img
                src={product.imageUrl || '/placeholder-phone.jpg'}
                className="card-img-top product-image"
                alt={product.name}
                onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'
                }}
            />
            <div className="card-body d-flex flex-column">
                <div className="mb-2">
                    <span className="product-brand">{product.brand}</span>
                </div>
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-muted small">
                    {product.description?.substring(0, 100)}
                    {product.description?.length > 100 && '...'}
                </p>

                {showAddons && (
                    <div className="mb-3">
                        <div className="form-check addon-checkbox">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id={`warranty-${product.id}`}
                                checked={addons.warranty}
                                onChange={(e) => handleAddonChange('warranty', e.target.checked)}
                            />
                            <label className="form-check-label addon-label" htmlFor={`warranty-${product.id}`}>
                                Bảo hành mở rộng
                            </label>
                        </div>
                        <div className="form-check addon-checkbox">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id={`packaging-${product.id}`}
                                checked={addons.packaging}
                                onChange={(e) => handleAddonChange('packaging', e.target.checked)}
                            />
                            <label className="form-check-label addon-label" htmlFor={`packaging-${product.id}`}>
                                Đóng gói cao cấp
                            </label>
                        </div>
                    </div>
                )}

                <div className="mt-auto">
                    <div className="product-price price-vnd mb-3">
                        {formatPrice(product.price)}
                    </div>
                    <button
                        className="btn btn-primary w-100"
                        onClick={handleAddToCart}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Đang thêm...
                            </>
                        ) : (
                            'Thêm vào giỏ'
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard

