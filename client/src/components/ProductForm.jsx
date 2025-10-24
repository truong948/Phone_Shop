import React, { useState, useEffect } from 'react'

function ProductForm({ product = null, onSubmit, onCancel, loading = false }) {
    const [formData, setFormData] = useState({
        name: '',
        brand: '',
        price: '',
        description: '',
        imageUrl: ''
    })

    const [errors, setErrors] = useState({})

    // Populate form when editing
    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                brand: product.brand || '',
                price: product.price || '',
                description: product.description || '',
                imageUrl: product.imageUrl || ''
            })
        }
    }, [product])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Tên sản phẩm là bắt buộc'
        }

        if (!formData.brand.trim()) {
            newErrors.brand = 'Thương hiệu là bắt buộc'
        }

        if (!formData.price || formData.price <= 0) {
            newErrors.price = 'Giá phải lớn hơn 0'
        }

        if (formData.imageUrl && !isValidUrl(formData.imageUrl)) {
            newErrors.imageUrl = 'URL hình ảnh không hợp lệ'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const isValidUrl = (string) => {
        try {
            new URL(string)
            return true
        } catch (_) {
            return false
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (validateForm()) {
            onSubmit({
                ...formData,
                price: parseInt(formData.price)
            })
        }
    }

    return (
        <div className="admin-form">
            <h4 className="mb-4">
                {product ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
            </h4>

            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">
                                Tên sản phẩm *
                            </label>
                            <input
                                type="text"
                                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Ví dụ: iPhone 15 Pro Max"
                            />
                            {errors.name && (
                                <div className="invalid-feedback">{errors.name}</div>
                            )}
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="brand" className="form-label">
                                Thương hiệu *
                            </label>
                            <input
                                type="text"
                                className={`form-control ${errors.brand ? 'is-invalid' : ''}`}
                                id="brand"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                placeholder="Ví dụ: Apple, Samsung, Xiaomi"
                            />
                            {errors.brand && (
                                <div className="invalid-feedback">{errors.brand}</div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="price" className="form-label">
                                Giá (VND) *
                            </label>
                            <input
                                type="number"
                                className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                                id="price"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Ví dụ: 24990000"
                                min="0"
                            />
                            {errors.price && (
                                <div className="invalid-feedback">{errors.price}</div>
                            )}
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="imageUrl" className="form-label">
                                URL hình ảnh
                            </label>
                            <input
                                type="url"
                                className={`form-control ${errors.imageUrl ? 'is-invalid' : ''}`}
                                id="imageUrl"
                                name="imageUrl"
                                value={formData.imageUrl}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                            />
                            {errors.imageUrl && (
                                <div className="invalid-feedback">{errors.imageUrl}</div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="description" className="form-label">
                        Mô tả
                    </label>
                    <textarea
                        className="form-control"
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Mô tả chi tiết về sản phẩm..."
                    />
                </div>

                <div className="d-flex gap-2">
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Đang lưu...
                            </>
                        ) : (
                            product ? 'Cập nhật' : 'Thêm mới'
                        )}
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    )
}

export default ProductForm

