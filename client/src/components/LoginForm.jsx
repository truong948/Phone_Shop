import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function LoginForm() {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const result = await login(formData.username, formData.password);

            if (result.success) {
                console.log('Đăng nhập thành công');
            } else {
                setError(result.error);
            }
        } catch (error) {
            setError('Có lỗi xảy ra khi đăng nhập');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    <div className="card shadow-lg border-0">
                        <div className="card-header bg-primary text-white text-center py-4">
                            <h3 className="mb-2">🔐 Đăng nhập quản trị</h3>
                            <p className="mb-0 opacity-75">Chỉ admin mới có thể truy cập</p>
                        </div>

                        <div className="card-body p-5">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="username" className="form-label fw-bold">
                                        👤 Tên đăng nhập
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control form-control-lg"
                                        id="username"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Nhập tên đăng nhập"
                                        required
                                        disabled={loading}
                                        style={{ borderRadius: '10px' }}
                                    />
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="password" className="form-label fw-bold">
                                        🔑 Mật khẩu
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control form-control-lg"
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Nhập mật khẩu"
                                        required
                                        disabled={loading}
                                        style={{ borderRadius: '10px' }}
                                    />
                                </div>

                                {error && (
                                    <div className="alert alert-danger d-flex align-items-center" role="alert">
                                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                                        <div>{error}</div>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg w-100 mb-3"
                                    disabled={loading}
                                    style={{
                                        borderRadius: '10px',
                                        padding: '12px',
                                        fontSize: '16px',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Đang đăng nhập...
                                        </>
                                    ) : (
                                        <>
                                            🚀 Đăng nhập ngay
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        <div className="card-footer bg-light text-center">
                            <div className="alert alert-info mb-0">
                                <strong>💡 Thông tin đăng nhập mặc định:</strong><br />
                                <strong>Username:</strong> <code>admin</code><br />
                                <strong>Password:</strong> <code>admin123</code>
                            </div>
                        </div>
                    </div>

                    {/* Quick Login Buttons */}
                    <div className="card mt-4">
                        <div className="card-body text-center">
                            <h6 className="card-title">⚡ Đăng nhập nhanh</h6>
                            <div className="d-grid gap-2">
                                <button
                                    className="btn btn-outline-primary"
                                    onClick={() => {
                                        setFormData({ username: 'admin', password: 'admin123' });
                                    }}
                                    disabled={loading}
                                >
                                    🔑 Sử dụng tài khoản mặc định
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginForm;
