const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.NODE_ENV === 'test'
    ? ':memory:'
    : path.resolve(__dirname, '../database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

const addColumn = (table, column) =>
    db.run(`ALTER TABLE ${table} ADD COLUMN ${column}`, (err) => {
        if (err && !err.message.includes('duplicate column')) {
            console.error(`Error adding ${table}.${column.split(' ')[0]} column`, err.message);
        }
    });

db.serialize(() => {
    // Enable foreign keys
    db.run('PRAGMA foreign_keys = ON');

    // Workspaces Table
    db.run(`CREATE TABLE IF NOT EXISTS workspaces (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        plan TEXT DEFAULT 'free', -- 'free', 'pro', 'enterprise'
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating workspaces table', err.message);
        } else {
            console.log('Workspaces table ready.');
        }
    });
    // Features default to workspace_id 1 (FK). Queued here, not from the callback above, so it runs
    // before any request issued after start-up.
    db.run("INSERT OR IGNORE INTO workspaces (id, name, plan) VALUES (1, 'Default Startup', 'free')");

    // Features Table
    db.run(`CREATE TABLE IF NOT EXISTS features (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        workspace_id INTEGER DEFAULT 1,
        title TEXT NOT NULL,
        description TEXT,
        votes INTEGER DEFAULT 0,
        status TEXT DEFAULT 'under_review',
        category TEXT DEFAULT 'feature',
        pledged_amount REAL DEFAULT 0,
        is_boosted INTEGER DEFAULT 0,
        deadline DATETIME,
        is_burned INTEGER DEFAULT 0,
        short_amount REAL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (workspace_id) REFERENCES workspaces(id)
    )`, (err) => {
        if (err) {
            console.error('Error creating features table', err.message);
        } else {
            console.log('Features table ready.');
        }
    });

    // Columns added after the first release, for databases created before them. They are queued here, not in the callback of the
    // CREATE above: from there they would only be queued once the server is already answering, and a request in between fails.
    addColumn('features', 'workspace_id INTEGER DEFAULT 1');
    addColumn('features', 'short_amount REAL DEFAULT 0');
    addColumn('features', 'pledged_amount REAL DEFAULT 0');
    addColumn('features', 'is_boosted INTEGER DEFAULT 0');
    addColumn('features', 'deadline DATETIME');
    addColumn('features', 'is_burned INTEGER DEFAULT 0');
    addColumn('features', 'ticker TEXT');

    // Comments Table
    db.run(`CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        feature_id INTEGER NOT NULL,
        content TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (feature_id) REFERENCES features(id) ON DELETE CASCADE
    )`, (err) => {
        if (err) {
            console.error('Error creating comments table', err.message);
        } else {
            console.log('Comments table ready.');
        }
    });

    // Pledges Table (Transaction History)
    db.run(`CREATE TABLE IF NOT EXISTS pledges (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        feature_id INTEGER NOT NULL,
        amount REAL NOT NULL,
        is_dark_pool INTEGER DEFAULT 0,
        is_short INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (feature_id) REFERENCES features(id) ON DELETE CASCADE
    )`, (err) => {
        if (err) {
            console.error('Error creating pledges table', err.message);
        } else {
            console.log('Pledges table ready.');
        }
    });

    addColumn('pledges', 'is_dark_pool INTEGER DEFAULT 0');
    addColumn('pledges', 'is_short INTEGER DEFAULT 0');

    // Payouts Table (Admin Withdrawals)
    db.run(`CREATE TABLE IF NOT EXISTS payouts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating payouts table', err.message);
        } else {
            console.log('Payouts table ready.');
        }
    });

    // Dividends Table (User Payouts)
    db.run(`CREATE TABLE IF NOT EXISTS dividends (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount_per_share REAL NOT NULL,
        total_distributed REAL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating dividends table', err.message);
        } else {
            console.log('Dividends table ready.');
        }
    });

    // Options Contracts Table
    db.run(`CREATE TABLE IF NOT EXISTS options_contracts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        feature_id INTEGER NOT NULL,
        type TEXT NOT NULL, -- 'call' or 'put'
        strike_price REAL NOT NULL,
        expiration_date DATETIME NOT NULL,
        premium_paid REAL NOT NULL,
        status TEXT DEFAULT 'active', -- 'active', 'exercised', 'expired'
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (feature_id) REFERENCES features(id) ON DELETE CASCADE
    )`, (err) => {
        if (err) {
            console.error('Error creating options_contracts table', err.message);
        } else {
            console.log('Options contracts table ready.');
        }
    });

    // Indexes for performance
    db.run('CREATE INDEX IF NOT EXISTS idx_features_status ON features(status)');
    db.run('CREATE INDEX IF NOT EXISTS idx_pledges_feature_id ON pledges(feature_id)');
    db.run('CREATE INDEX IF NOT EXISTS idx_features_category ON features(category)');
    db.run('CREATE INDEX IF NOT EXISTS idx_features_is_boosted ON features(is_boosted)');
    // Feeds /api/features (sparklines) and /api/pledges/recent: both read the newest pledges first,
    // which without this index means a full scan plus a temp B-tree sort on every poll.
    db.run('CREATE INDEX IF NOT EXISTS idx_pledges_created_at ON pledges(created_at)');
});

module.exports = db;
