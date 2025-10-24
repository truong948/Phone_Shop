import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginButton() {
    const { isAuthenticated, user, logout, loading } = useAuth();

    if (loading) {
        return (
            <div className="nav-item">
                <span className="nav-link">
                    <div className="spinner-border spinner-border-sm me-2" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    Đang kiểm tra...
                </span>
            </div>
        );
    }

    if (isAuthenticated()) {
        return (
            <div className="nav-item dropdown">
                <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    👤 {user?.username}
                </a>
                <ul className="dropdown-menu">
                    <li>
                        <span className="dropdown-item-text">
                            <small className="text-muted">
                                Role: {user?.role}
                            </small>
                        </span>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                        <button
                            className="dropdown-item text-danger"
                            onClick={logout}
                        >
                            🚪 Đăng xuất
                        </button>
                    </li>
                </ul>
            </div>
        );
    }

    return (
        <div className="nav-item">
            <Link
                className="nav-link btn btn-outline-light px-3"
                to="/admin"
                style={{
                    border: '2px solid #fff',
                    borderRadius: '25px',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#fff';
                    e.target.style.color = '#007bff';
                }}
                onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#fff';
                }}
            >
                🔐 Đăng nhập
            </Link>
        </div>
    );
}

export default LoginButton;
