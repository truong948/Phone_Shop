import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import DebugAuth from '../components/DebugAuth'
import '../utils/testAuth'
import { forceLogout } from '../utils/forceLogout'
import '../utils/checkAuthStatus'

function Home() {
    const [brands, setBrands] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const { isAuthenticated, isAdmin } = useAuth()

    useEffect(() => {
        fetchBrands()
    }, [])

    const fetchBrands = async () => {
        try {
            const response = await api.get('/products/brands')
            if (response.data.success) {
                setBrands(response.data.data)
            }
        } catch (error) {
            console.error('Error fetching brands:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`
        }
    }

    return (
        <div className="fade-in">
            {/* Debug Info */}
            <DebugAuth />

            {/* Clear Auth Instructions */}
            <div className="alert alert-warning">
                <h6>🔧 Hướng dẫn debug:</h6>
                <ol className="mb-0">
                    <li>Nếu không thấy nút "Đăng nhập", hãy nhấn nút 🔄 để reset authentication</li>
                    <li>Nếu vẫn không hoạt động, nhấn nút 🗑️ để xóa tất cả dữ liệu</li>
                    <li>Kiểm tra console để xem debug logs</li>
                </ol>
                <div className="mt-3">
                    <button
                        className="btn btn-danger btn-sm"
                        onClick={forceLogout}
                    >
                        🚨 Force Logout & Clear All Data
                    </button>
                </div>
            </div>

            {/* Status Banner */}
            {isAuthenticated() && isAdmin() && (
                <div className="alert alert-success text-center mb-0">
                    <strong>👋 Chào mừng admin!</strong> Bạn đã đăng nhập với quyền quản trị
                </div>
            )}

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <h1 className="hero-title">
                                📱 Phone Shop
                            </h1>
                            <p className="hero-subtitle">
                                Khám phá thế giới điện thoại với đầy đủ các thương hiệu hàng đầu
                            </p>

                            {/* Search Form */}
                            <form onSubmit={handleSearch} className="d-flex gap-2">
                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    placeholder="Tìm kiếm điện thoại..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    className="btn btn-light btn-lg"
                                >
                                    🔍 Tìm kiếm
                                </button>
                            </form>
                        </div>

                        <div className="col-lg-6 text-center">
                            <div className="hero-image">
                                <img
                                    src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
                                    alt="Phone Shop"
                                    className="img-fluid rounded"
                                    style={{ maxHeight: '400px' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-5">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-md-4 mb-4">
                            <div className="card h-100 border-0">
                                <div className="card-body">
                                    <div className="display-4 mb-3">🏪</div>
                                    <h5 className="card-title">Đa dạng thương hiệu</h5>
                                    <p className="card-text">
                                        Từ Apple, Samsung đến Xiaomi, OPPO - đầy đủ các thương hiệu hàng đầu
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="card h-100 border-0">
                                <div className="card-body">
                                    <div className="display-4 mb-3">💰</div>
                                    <h5 className="card-title">Giá cả cạnh tranh</h5>
                                    <p className="card-text">
                                        Nhiều chương trình khuyến mãi và chiến lược định giá linh hoạt
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="card h-100 border-0">
                                <div className="card-body">
                                    <div className="display-4 mb-3">🛡️</div>
                                    <h5 className="card-title">Bảo hành & Dịch vụ</h5>
                                    <p className="card-text">
                                        Bảo hành mở rộng và đóng gói cao cấp với Decorator Pattern
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brands Section */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h2 className="text-center mb-5">Thương hiệu nổi bật</h2>

                    {loading ? (
                        <div className="text-center">
                            <div className="spinner-border" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="row">
                            {brands.map((brand, index) => (
                                <div key={index} className="col-md-3 col-sm-6 mb-3">
                                    <Link
                                        to={`/products?brand=${encodeURIComponent(brand)}`}
                                        className="text-decoration-none"
                                    >
                                        <div className="card h-100 text-center hover-shadow">
                                            <div className="card-body">
                                                <h5 className="card-title">{brand}</h5>
                                                <p className="card-text text-muted">
                                                    Xem tất cả sản phẩm {brand}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-5">
                <div className="container text-center">
                    <h2 className="mb-4">Bắt đầu mua sắm ngay!</h2>
                    <p className="lead mb-4">
                        Khám phá bộ sưu tập điện thoại đa dạng với công nghệ tiên tiến
                    </p>
                    <div className="d-flex gap-3 justify-content-center flex-wrap">
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Xem tất cả sản phẩm
                        </Link>
                        {!isAuthenticated() && (
                            <Link
                                to="/admin"
                                className="btn btn-outline-primary btn-lg"
                                style={{
                                    background: 'linear-gradient(45deg, #007bff, #0056b3)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '25px',
                                    padding: '12px 30px',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    textDecoration: 'none',
                                    boxShadow: '0 4px 15px rgba(0, 123, 255, 0.3)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 6px 20px rgba(0, 123, 255, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 4px 15px rgba(0, 123, 255, 0.3)';
                                }}
                            >
                                🔐 Đăng nhập quản trị
                            </Link>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home

