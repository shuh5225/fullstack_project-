const Database = require('better-sqlite3')
const path = require('path')

const db = new Database(path.join(__dirname, '../database.db'))

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

// Create all tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'student',
    semester INTEGER,
    branch TEXT DEFAULT 'CSE',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS roadmaps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    topic TEXT,
    description TEXT,
    icon TEXT,
    steps TEXT DEFAULT '[]',
    total_steps INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS roadmap_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    roadmap_id INTEGER REFERENCES roadmaps(id),
    completed_steps TEXT DEFAULT '[]',
    last_updated TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, roadmap_id)
  );

  CREATE TABLE IF NOT EXISTS quizzes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    topic TEXT NOT NULL,
    subtopic TEXT,
    duration_minutes INTEGER DEFAULT 15,
    questions TEXT DEFAULT '[]',
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    quiz_id INTEGER REFERENCES quizzes(id),
    answers TEXT DEFAULT '[]',
    score REAL,
    time_taken INTEGER,
    auto_submitted INTEGER DEFAULT 0,
    completed_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS wiki_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author_id INTEGER REFERENCES users(id),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    year INTEGER NOT NULL,
    type TEXT DEFAULT 'on-campus',
    outcome TEXT,
    rounds INTEGER DEFAULT 2,
    content TEXT NOT NULL,
    tags TEXT DEFAULT '[]',
    upvotes TEXT DEFAULT '[]',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS resumes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE REFERENCES users(id),
    personal_info TEXT DEFAULT '{}',
    education TEXT DEFAULT '[]',
    skills TEXT DEFAULT '{}',
    projects TEXT DEFAULT '[]',
    experience TEXT DEFAULT '[]',
    certifications TEXT DEFAULT '[]',
    ats_score REAL,
    ats_breakdown TEXT,
    updated_at TEXT DEFAULT (datetime('now'))
  );
`)

module.exports = db
