import { getDB } from './config/db.js';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function initializeDatabase() {
    try {
        const db = getDB();

        // Read and execute schema
        const schemaPath = join(__dirname, 'db', 'schema.sql');
        const schema = readFileSync(schemaPath, 'utf8');

        // Execute schema directly
        db.exec(schema);

        console.log('✅ Database schema initialized successfully');
    } catch (error) {
        console.error('❌ Error initializing database:', error);
        process.exit(1);
    }
}

// Chạy script
initializeDatabase();
