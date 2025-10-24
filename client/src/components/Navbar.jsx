import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { resetAuth, clearAllAuth } from '../utils/resetAuth'
import LoginButton from './LoginButton'

function Navbar() {
    const location = useLocation()
    const { totals } = useCart()
    const { user, logout, isAuthenticated, isAdmin, loading } = useAuth()

    // Debug log
    console.log('Navbar render:', { user, isAuthenticated: isAuthenticated(), isAdmin: isAdmin(), loading })

    const isActive = (path) => {
        return location.pathname === path ? 'active' : ''
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    📱 Phone Shop
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link
                                className={`nav-link ${isActive('/')}`}
                                to="/"
                            >
                                Trang chủ
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link ${isActive('/products')}`}
                                to="/products"
                            >
                                Sản phẩm
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link ${isActive('/cart')}`}
                                to="/cart"
                            >
                                Giỏ hàng
                                {totals.itemCount > 0 && (
                                    <span className="badge bg-danger ms-1">
                                        {totals.itemCount}
                                    </span>
                                )}
                            </Link>
                        </li>
                        {isAuthenticated() && isAdmin() && (
                            <li className="nav-item">
                                <Link
                                    className={`nav-link ${isActive('/admin')}`}
                                    to="/admin"
                                >
                                    ⚙️ Quản lý
                                </Link>
                            </li>
                        )}
                    </ul>

                    <div className="navbar-nav">
                        <Link
                            className="nav-link position-relative"
                            to="/cart"
                        >
                            🛒 Giỏ hàng
                            {totals.itemCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    {totals.itemCount}
                                </span>
                            )}
                        </Link>

                        <LoginButton />

                        {/* Debug buttons - only show in development */}
                        {!isAuthenticated() && (
                            <div className="nav-item d-flex gap-1">
                                <button
                                    className="btn btn-sm btn-outline-warning"
                                    onClick={resetAuth}
                                    title="Reset authentication"
                                >
                                    🔄
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={clearAllAuth}
                                    title="Clear all data"
                                >
                                    🗑️
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar

