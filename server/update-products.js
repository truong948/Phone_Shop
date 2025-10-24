// Update products script
import { getDB } from './config/db.js';
import { readFileSync } from 'fs';
import { join } from 'path';

const db = getDB();
const seedPath = join(process.cwd(), 'db', 'seed.sql');
const seedData = readFileSync(seedPath, 'utf8');

console.log('🌱 Seeding database with new products...');
db.exec(seedData);
console.log('✅ Database seeded successfully');

const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get();
console.log(`📱 ${productCount.count} products in database`);

const brands = db.prepare('SELECT DISTINCT brand FROM products').all();
console.log(`🏷️  Brands: ${brands.map(b => b.brand).join(', ')}`);

