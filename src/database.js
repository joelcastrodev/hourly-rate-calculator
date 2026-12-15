const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create or open the database file in the root directory
const dbPath = path.resolve(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize the database table
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS calculations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        target_annual_income INTEGER,
        annual_expenses INTEGER,
        tax_rate_percent REAL,
        billable_hours_per_year INTEGER,
        minimum_hourly_rate INTEGER,
        recommended_hourly_rate INTEGER,
        currency TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

module.exports = db;