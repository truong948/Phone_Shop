import React, { useState, useEffect } from 'react'
import { api } from '../services/api'

function PriceBadge({ productId, basePrice, strategy = 'none', value = 0, onPriceUpdate }) {
    const [pricing, setPricing] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (strategy !== 'none') {
            fetchPricing()
        } else {
            setPricing({
                finalPrice: basePrice,
                breakdown: {
                    originalPrice: basePrice,
                    discount: 0,
                    discountType: 'none'
                }
            })
        }
    }, [productId, strategy, value])

    const fetchPricing = async () => {
        setLoading(true)
        try {
            const response = await api.get(`/products/${productId}/pricing`, {
                params: { strategy, value }
            })

            if (response.data.success) {
                setPricing(response.data.data.pricing)
                if (onPriceUpdate) {
                    onPriceUpdate(response.data.data.pricing)
                }
            }
        } catch (error) {
            console.error('Error fetching pricing:', error)
            // Fallback to base price
            setPricing({
                finalPrice: basePrice,
                breakdown: {
                    originalPrice: basePrice,
                    discount: 0,
                    discountType: 'none'
                }
            })
        } finally {
            setLoading(false)
        }
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    if (loading) {
        return (
            <div className="d-flex align-items-center">
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                <span>Đang tính giá...</span>
            </div>
        )
    }

    if (!pricing) {
        return <span className="price-vnd">{formatPrice(basePrice)}</span>
    }

    const { finalPrice, breakdown } = pricing
    const hasDiscount = breakdown.discount > 0

    return (
        <div className="price-badge">
            {hasDiscount ? (
                <div>
                    <div className="d-flex align-items-center">
                        <span className="text-decoration-line-through text-muted me-2">
                            {formatPrice(breakdown.originalPrice)}
                        </span>
                        <span className="badge bg-danger me-2">
                            -{breakdown.discountType === 'percentage'
                                ? `${breakdown.discountPercentage || breakdown.discount}%`
                                : formatPrice(breakdown.discount)
                            }
                        </span>
                    </div>
                    <div className="fw-bold text-success fs-5">
                        {formatPrice(finalPrice)}
                    </div>
                </div>
            ) : (
                <div className="fw-bold price-vnd fs-5">
                    {formatPrice(finalPrice)}
                </div>
            )}

            {breakdown.discountType !== 'none' && (
                <small className="text-muted d-block">
                    Chiến lược: {breakdown.strategy}
                    {breakdown.season && ` - ${breakdown.season}`}
                </small>
            )}
        </div>
    )
}

export default PriceBadge

