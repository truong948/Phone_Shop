import jwt from 'jsonwebtoken';
import UserModel from '../models/userModel.js';

const JWT_SECRET = process.env.JWT_SECRET || 'phone-shop-secret-key-2024';
const JWT_EXPIRES_IN = '24h';

class AuthController {
    constructor() {
        this.userModel = new UserModel();
    }

    // Đăng nhập
    async login(req, res) {
        try {
            const { username, password } = req.body;

            // Validation
            if (!username || !password) {
                return res.status(400).json({
                    success: false,
                    error: 'Username và password là bắt buộc'
                });
            }

            // Tìm user
            const user = this.userModel.findByUsername(username);
            if (!user) {
                return res.status(401).json({
                    success: false,
                    error: 'Username hoặc password không đúng'
                });
            }

            // Kiểm tra password
            const isValidPassword = await this.userModel.verifyPassword(password, user.password);
            if (!isValidPassword) {
                return res.status(401).json({
                    success: false,
                    error: 'Username hoặc password không đúng'
                });
            }

            // Tạo JWT token
            const token = jwt.sign(
                {
                    id: user.id,
                    username: user.username,
                    role: user.role
                },
                JWT_SECRET,
                { expiresIn: JWT_EXPIRES_IN }
            );

            // Trả về thông tin user (không bao gồm password)
            const { password: _, ...userWithoutPassword } = user;

            res.json({
                success: true,
                message: 'Đăng nhập thành công',
                data: {
                    user: userWithoutPassword,
                    token
                }
            });

        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({
                success: false,
                error: 'Lỗi server khi đăng nhập'
            });
        }
    }

    // Đăng xuất (client-side sẽ xóa token)
    logout(req, res) {
        res.json({
            success: true,
            message: 'Đăng xuất thành công'
        });
    }

    // Lấy thông tin user hiện tại
    async getCurrentUser(req, res) {
        try {
            const userId = req.user.id;
            const user = this.userModel.findById(userId);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    error: 'User không tồn tại'
                });
            }

            // Trả về thông tin user (không bao gồm password)
            const { password, ...userWithoutPassword } = user;

            res.json({
                success: true,
                data: userWithoutPassword
            });

        } catch (error) {
            console.error('Get current user error:', error);
            res.status(500).json({
                success: false,
                error: 'Lỗi server khi lấy thông tin user'
            });
        }
    }

    // Tạo user mới (chỉ admin)
    async createUser(req, res) {
        try {
            const { username, password, role = 'admin' } = req.body;

            // Validation
            if (!username || !password) {
                return res.status(400).json({
                    success: false,
                    error: 'Username và password là bắt buộc'
                });
            }

            if (password.length < 6) {
                return res.status(400).json({
                    success: false,
                    error: 'Password phải có ít nhất 6 ký tự'
                });
            }

            // Kiểm tra user đã tồn tại
            if (this.userModel.exists(username)) {
                return res.status(400).json({
                    success: false,
                    error: 'Username đã tồn tại'
                });
            }

            // Tạo user mới
            const newUser = await this.userModel.createUser(username, password, role);

            res.status(201).json({
                success: true,
                message: 'Tạo user thành công',
                data: newUser
            });

        } catch (error) {
            console.error('Create user error:', error);
            res.status(500).json({
                success: false,
                error: error.message || 'Lỗi server khi tạo user'
            });
        }
    }

    // Xác thực token middleware
    authenticateToken(req, res, next) {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({
                success: false,
                error: 'Token không được cung cấp'
            });
        }

        jwt.verify(token, JWT_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({
                    success: false,
                    error: 'Token không hợp lệ hoặc đã hết hạn'
                });
            }

            req.user = user;
            next();
        });
    }

    // Kiểm tra quyền admin
    requireAdmin(req, res, next) {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                error: 'Chỉ admin mới có quyền truy cập'
            });
        }
        next();
    }
}

export default AuthController;
