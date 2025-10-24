import { getDB } from './config/db.js';
import bcrypt from 'bcryptjs';

async function createAdmin() {
    try {
        const db = getDB();

        // Kiểm tra xem đã có admin chưa
        const existingAdmin = db.prepare('SELECT * FROM users WHERE username = ?').get('admin');

        if (existingAdmin) {
            console.log('✅ Admin user đã tồn tại');
            return;
        }

        // Tạo admin user
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash('admin123', saltRounds);

        const stmt = db.prepare(`
            INSERT INTO users (username, password, role)
            VALUES (?, ?, ?)
        `);

        const result = stmt.run('admin', hashedPassword, 'admin');

        console.log('✅ Admin user đã được tạo thành công');
        console.log('📝 Username: admin');
        console.log('🔑 Password: admin123');
        console.log('⚠️  Vui lòng đổi password sau khi đăng nhập lần đầu!');

    } catch (error) {
        console.error('❌ Lỗi khi tạo admin user:', error);
    }
}

// Chạy script
createAdmin();
