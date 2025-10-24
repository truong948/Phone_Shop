import React from 'react';
import { useAuth } from '../context/AuthContext';
import Login from './Login';

function ProtectedRoute({ children }) {
    const { isAuthenticated, isAdmin, loading } = useAuth();

    // Hiển thị loading khi đang kiểm tra authentication
    if (loading) {
        return (
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-md-6 text-center">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-3">Đang kiểm tra quyền truy cập...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Nếu chưa đăng nhập, hiển thị form đăng nhập
    if (!isAuthenticated()) {
        return (
            <div>
                <div className="alert alert-warning text-center mb-0">
                    <h5>🔒 Truy cập bị hạn chế</h5>
                    <p className="mb-0">Bạn cần đăng nhập để truy cập trang quản trị</p>
                </div>
                <Login />
            </div>
        );
    }

    // Nếu đã đăng nhập nhưng không phải admin
    if (!isAdmin()) {
        return (
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card">
                            <div className="card-header bg-danger text-white text-center">
                                <h4 className="mb-0">🚫 Truy cập bị từ chối</h4>
                            </div>
                            <div className="card-body text-center">
                                <div className="mb-4">
                                    <i className="bi bi-shield-exclamation" style={{ fontSize: '4rem', color: '#dc3545' }}></i>
                                </div>
                                <h5>Bạn không có quyền truy cập trang này</h5>
                                <p className="text-muted">
                                    Chỉ admin mới có thể truy cập trang quản trị.
                                </p>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => window.location.href = '/'}
                                >
                                    🏠 Về trang chủ
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Nếu đã đăng nhập và là admin, hiển thị nội dung được bảo vệ
    return children;
}

export default ProtectedRoute;
