import { getDB } from '../config/db.js';
import bcrypt from 'bcryptjs';

class UserModel {
    constructor() {
        this.db = getDB();
    }

    // Tạo user mới
    async createUser(username, password, role = 'admin') {
        try {
            // Hash password
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            const stmt = this.db.prepare(`
                INSERT INTO users (username, password, role)
                VALUES (?, ?, ?)
            `);

            const result = stmt.run(username, hashedPassword, role);
            return {
                id: result.lastInsertRowid,
                username,
                role,
                createdAt: new Date().toISOString()
            };
        } catch (error) {
            if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
                throw new Error('Username đã tồn tại');
            }
            throw error;
        }
    }

    // Tìm user theo username
    findByUsername(username) {
        const stmt = this.db.prepare('SELECT * FROM users WHERE username = ?');
        return stmt.get(username);
    }

    // Tìm user theo ID
    findById(id) {
        const stmt = this.db.prepare('SELECT * FROM users WHERE id = ?');
        return stmt.get(id);
    }

    // Xác thực password
    async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Lấy tất cả users (chỉ admin)
    getAllUsers() {
        const stmt = this.db.prepare('SELECT id, username, role, createdAt FROM users ORDER BY createdAt DESC');
        return stmt.all();
    }

    // Cập nhật user
    async updateUser(id, updates) {
        const allowedFields = ['username', 'role'];
        const updateFields = [];
        const values = [];

        for (const [key, value] of Object.entries(updates)) {
            if (allowedFields.includes(key) && value !== undefined) {
                updateFields.push(`${key} = ?`);
                values.push(value);
            }
        }

        if (updateFields.length === 0) {
            throw new Error('Không có trường nào để cập nhật');
        }

        values.push(id);
        const stmt = this.db.prepare(`
            UPDATE users 
            SET ${updateFields.join(', ')}, updatedAt = CURRENT_TIMESTAMP
            WHERE id = ?
        `);

        const result = stmt.run(...values);
        return result.changes > 0;
    }

    // Xóa user
    deleteUser(id) {
        const stmt = this.db.prepare('DELETE FROM users WHERE id = ?');
        const result = stmt.run(id);
        return result.changes > 0;
    }

    // Kiểm tra user có tồn tại không
    exists(username) {
        const stmt = this.db.prepare('SELECT COUNT(*) as count FROM users WHERE username = ?');
        const result = stmt.get(username);
        return result.count > 0;
    }
}

export default UserModel;
