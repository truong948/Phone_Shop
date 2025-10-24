// Database initialization script
// Creates database and runs schema + seed
import { getDB } from '../config/db.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function initializeDatabase() {
    try {
        console.log('🚀 Initializing Phone Shop Database...');

        const db = getDB();

        // Read and execute schema
        console.log('📋 Creating database schema...');
        const schemaPath = join(__dirname, '..', 'db', 'schema.sql');
        const schema = readFileSync(schemaPath, 'utf8');

        const statements = schema.split(';').filter(stmt => stmt.trim());
        statements.forEach(statement => {
            if (statement.trim()) {
                db.exec(statement);
            }
        });

        console.log('✅ Database schema created successfully');

        // Read and execute seed data
        console.log('🌱 Seeding database with sample data...');
        const seedPath = join(__dirname, '..', 'db', 'seed.sql');
        const seedData = readFileSync(seedPath, 'utf8');

        const seedStatements = seedData.split(';').filter(stmt => stmt.trim());
        seedStatements.forEach(statement => {
            if (statement.trim()) {
                db.exec(statement);
            }
        });

        console.log('✅ Database seeded successfully');

        // Verify data
        const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get();
        console.log(`📱 ${productCount.count} products added to database`);

        const brands = db.prepare('SELECT DISTINCT brand FROM products').all();
        console.log(`🏷️  Brands: ${brands.map(b => b.brand).join(', ')}`);

        console.log('🎉 Database initialization completed successfully!');

    } catch (error) {
        console.error('❌ Error initializing database:', error);
        process.exit(1);
    }
}

// Run initialization if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    initializeDatabase();
}

export { initializeDatabase };

