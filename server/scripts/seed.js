// Database seeding script
// Populates the database with sample data
import { getDB } from '../config/db.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function seedDatabase() {
    try {
        const db = getDB();

        // Read and execute seed data
        const seedPath = join(__dirname, '..', 'db', 'seed.sql');
        const seedData = readFileSync(seedPath, 'utf8');

        // Split seed data into individual statements and execute
        const statements = seedData.split(';').filter(stmt => stmt.trim());
        statements.forEach(statement => {
            if (statement.trim()) {
                db.exec(statement);
            }
        });

        console.log('✅ Database seeded successfully with sample data');

        // Verify data
        const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get();
        console.log(`📱 ${productCount.count} products added to database`);

        const brands = db.prepare('SELECT DISTINCT brand FROM products').all();
        console.log(`🏷️  Brands: ${brands.map(b => b.brand).join(', ')}`);

    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    seedDatabase();
}

export { seedDatabase };

