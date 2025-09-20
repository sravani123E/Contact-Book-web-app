const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Initialize the SQLite database
const dbPath = path.resolve(__dirname, '../../contacts.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');
    }
});

// Create contacts table if it does not exist
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL
    )`, (err) => {
        if (err) {
            console.error('Error creating table ' + err.message);
        }
    });
});

// Export the database connection
module.exports = db;