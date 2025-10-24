import React, { useState, useEffect } from 'react'
import ProductForm from '../components/ProductForm'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'

function Admin() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [editingProduct, setEditingProduct] = useState(null)
    const [formLoading, setFormLoading] = useState(false)
    const { user, logout } = useAuth()

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await api.get('/products', {
                params: { pageSize: 100 } // Get all products for admin
            })

            if (response.data.success) {
                setProducts(response.data.data)
            }
        } catch (error) {
            console.error('Error fetching products:', error)
            setError('Không thể tải danh sách sản phẩm')
        } finally {
            setLoading(false)
        }
    }

    const handleCreateProduct = async (productData) => {
        setFormLoading(true)
        try {
            const response = await api.post('/products', productData)

            if (response.data.success) {
                setProducts(prev => [response.data.data, ...prev])
                setShowForm(false)
                alert('Sản phẩm đã được tạo thành công!')
            }
        } catch (error) {
            console.error('Error creating product:', error)
            alert(error.response?.data?.error || 'Không thể tạo sản phẩm')
        } finally {
            setFormLoading(false)
        }
    }

    const handleUpdateProduct = async (productData) => {
        setFormLoading(true)
        try {
            const response = await api.put(`/products/${editingProduct.id}`, productData)

            if (response.data.success) {
                setProducts(prev =>
                    prev.map(p => p.id === editingProduct.id ? response.data.data : p)
                )
                setEditingProduct(null)
                setShowForm(false)
                alert('Sản phẩm đã được cập nhật thành công!')
            }
        } catch (error) {
            console.error('Error updating product:', error)
            alert(error.response?.data?.error || 'Không thể cập nhật sản phẩm')
        } finally {
            setFormLoading(false)
        }
    }

    const handleDeleteProduct = async (productId) => {
        if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
            try {
                const response = await api.delete(`/products/${productId}`)

                if (response.data.success) {
                    setProducts(prev => prev.filter(p => p.id !== productId))
                    alert('Sản phẩm đã được xóa thành công!')
                }
            } catch (error) {
                console.error('Error deleting product:', error)
                alert(error.response?.data?.error || 'Không thể xóa sản phẩm')
            }
        }
    }

    const handleEditProduct = (product) => {
        setEditingProduct(product)
        setShowForm(true)
    }

    const handleCancelForm = () => {
        setEditingProduct(null)
        setShowForm(false)
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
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

    return (
        <div className="container py-4">
            <div className="row">
                <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h1>⚙️ Quản lý sản phẩm</h1>
                            <p className="text-muted mb-0">
                                Xin chào, <strong>{user?.username}</strong>! 👋
                            </p>
                        </div>
                        <div className="d-flex gap-2">
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowForm(true)}
                            >
                                ➕ Thêm sản phẩm mới
                            </button>
                            <button
                                className="btn btn-outline-danger"
                                onClick={logout}
                            >
                                🚪 Đăng xuất
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <div className="row">
                <div className="col-lg-8">
                    {/* Products Table */}
                    <div className="admin-table">
                        <div className="table-responsive">
                            <table className="table table-hover mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>Hình ảnh</th>
                                        <th>Tên sản phẩm</th>
                                        <th>Thương hiệu</th>
                                        <th>Giá</th>
                                        <th>Ngày tạo</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product.id}>
                                            <td>
                                                <img
                                                    src={product.imageUrl || '/placeholder-phone.jpg'}
                                                    alt={product.name}
                                                    className="rounded"
                                                    style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                                    onError={(e) => {
                                                        e.target.src = 'https://via.placeholder.com/50x50?text=No+Image'
                                                    }}
                                                />
                                            </td>
                                            <td>
                                                <div>
                                                    <div className="fw-bold">{product.name}</div>
                                                    <small className="text-muted">
                                                        {product.description?.substring(0, 50)}
                                                        {product.description?.length > 50 && '...'}
                                                    </small>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="badge bg-secondary">{product.brand}</span>
                                            </td>
                                            <td>
                                                <span className="price-vnd">{formatPrice(product.price)}</span>
                                            </td>
                                            <td>
                                                <small className="text-muted">
                                                    {new Date(product.createdAt).toLocaleDateString('vi-VN')}
                                                </small>
                                            </td>
                                            <td>
                                                <div className="btn-group btn-group-sm">
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => handleEditProduct(product)}
                                                    >
                                                        ✏️
                                                    </button>
                                                    <button
                                                        className="btn btn-outline-danger"
                                                        onClick={() => handleDeleteProduct(product.id)}
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {products.length === 0 && (
                        <div className="empty-state">
                            <div className="empty-state-icon">📱</div>
                            <h3>Chưa có sản phẩm nào</h3>
                            <p>Hãy thêm sản phẩm đầu tiên để bắt đầu!</p>
                        </div>
                    )}
                </div>

                <div className="col-lg-4">
                    {/* Product Form */}
                    {showForm && (
                        <ProductForm
                            product={editingProduct}
                            onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
                            onCancel={handleCancelForm}
                            loading={formLoading}
                        />
                    )}

                    {/* Admin Info */}
                    <div className="card mt-4">
                        <div className="card-header">
                            <h5 className="mb-0">Thông tin quản trị</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <h6>Tổng số sản phẩm:</h6>
                                <span className="badge bg-primary fs-6">{products.length}</span>
                            </div>

                            <div className="mb-3">
                                <h6>Thương hiệu:</h6>
                                <div className="d-flex flex-wrap gap-1">
                                    {[...new Set(products.map(p => p.brand))].map(brand => (
                                        <span key={brand} className="badge bg-secondary">{brand}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-3">
                                <h6>Giá trung bình:</h6>
                                <span className="price-vnd">
                                    {products.length > 0
                                        ? formatPrice(products.reduce((sum, p) => sum + p.price, 0) / products.length)
                                        : '0 VND'
                                    }
                                </span>
                            </div>

                            <hr />

                            <h6>Design Patterns được sử dụng:</h6>
                            <ul className="list-unstyled small">
                                <li>🏗️ <strong>Singleton:</strong> Database connection</li>
                                <li>📊 <strong>Strategy:</strong> Pricing strategies</li>
                                <li>🎨 <strong>Decorator:</strong> Product add-ons</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Admin

