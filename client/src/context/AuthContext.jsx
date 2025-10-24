import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(null);

    // Kiểm tra token khi component mount
    useEffect(() => {
        const checkAuth = async () => {
            // Clear any existing token on startup for debugging
            const existingToken = localStorage.getItem('token');
            if (existingToken) {
                console.log('🧹 Found existing token, clearing for fresh start...');
                localStorage.removeItem('token');
                setToken(null);
                setUser(null);
                setLoading(false);
                return;
            }

            if (token) {
                try {
                    // Set token vào header
                    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                    // Kiểm tra token có hợp lệ không
                    const response = await api.get('/auth/me');
                    if (response.data.success) {
                        setUser(response.data.data);
                    } else {
                        // Token không hợp lệ, xóa khỏi localStorage
                        localStorage.removeItem('token');
                        setToken(null);
                        delete api.defaults.headers.common['Authorization'];
                    }
                } catch (error) {
                    console.error('Auth check failed:', error);
                    // Token không hợp lệ, xóa khỏi localStorage
                    localStorage.removeItem('token');
                    setToken(null);
                    delete api.defaults.headers.common['Authorization'];
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, [token]);

    // Đăng nhập
    const login = async (username, password) => {
        try {
            const response = await api.post('/auth/login', {
                username,
                password
            });

            if (response.data.success) {
                const { user: userData, token: newToken } = response.data.data;

                // Lưu token vào localStorage
                localStorage.setItem('token', newToken);
                setToken(newToken);
                setUser(userData);

                // Set token vào header
                api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

                return { success: true };
            } else {
                return { success: false, error: response.data.error };
            }
        } catch (error) {
            console.error('Login error:', error);
            return {
                success: false,
                error: error.response?.data?.error || 'Lỗi khi đăng nhập'
            };
        }
    };

    // Đăng xuất
    const logout = async () => {
        try {
            // Gọi API logout (optional)
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Xóa token khỏi localStorage
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
            delete api.defaults.headers.common['Authorization'];
        }
    };

    // Kiểm tra user có phải admin không
    const isAdmin = () => {
        return user && user.role === 'admin';
    };

    // Kiểm tra đã đăng nhập chưa
    const isAuthenticated = () => {
        console.log('AuthContext - isAuthenticated check:', { user, token, loading });
        return !!user;
    };

    const value = {
        user,
        loading,
        login,
        logout,
        isAdmin,
        isAuthenticated
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
