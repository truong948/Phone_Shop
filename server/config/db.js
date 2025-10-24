// Pattern: Singleton - Database connection
// Ensures only one database connection instance exists across the application
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let instance = null;

/**
 * Singleton pattern implementation for database connection
 * Returns the same database instance across the entire application
 * @returns {Database} SQLite database instance
 */
export function getDB() {
    if (!instance) {
        const dbPath = join(__dirname, '../db/phone_shop.sqlite');
        instance = new Database(dbPath);

        // Enable WAL mode for better concurrent access
        instance.pragma('journal_mode = WAL');

        // Enable foreign keys
        instance.pragma('foreign_keys = ON');

        console.log('Database connection established:', dbPath);
    }
    return instance;
}

/**
 * Close database connection (useful for testing)
 */
export function closeDB() {
    if (instance) {
        instance.close();
        instance = null;
        console.log('Database connection closed');
    }
}

