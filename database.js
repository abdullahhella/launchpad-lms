const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'launchpad.db');
let db;

async function initialize() {
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'trainee',
    intensity TEXT DEFAULT 'standard',
    preferred_lang TEXT DEFAULT 'en',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    week_number INTEGER NOT NULL,
    track_name TEXT NOT NULL,
    completed INTEGER DEFAULT 0,
    reflection TEXT,
    completed_at DATETIME,
    UNIQUE(user_id, week_number, track_name),
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  // Create default admin if none exists
  const adminCheck = db.exec("SELECT id FROM users WHERE role='admin' LIMIT 1");
  if (adminCheck.length === 0 || adminCheck[0].values.length === 0) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.run("INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
      ['admin', 'admin@launchpad.local', hash]);
    console.log('Default admin account created (admin / admin123)');
  }

  save();
  return db;
}

function save() {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

function getUser(username) {
  const stmt = db.prepare("SELECT * FROM users WHERE username = ?");
  stmt.bind([username]);
  if (stmt.step()) {
    const row = stmt.getAsObject();
    stmt.free();
    return row;
  }
  stmt.free();
  return null;
}

function getUserById(id) {
  const stmt = db.prepare("SELECT * FROM users WHERE id = ?");
  stmt.bind([id]);
  if (stmt.step()) {
    const row = stmt.getAsObject();
    stmt.free();
    return row;
  }
  stmt.free();
  return null;
}

function getUserByEmail(email) {
  const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
  stmt.bind([email]);
  if (stmt.step()) {
    const row = stmt.getAsObject();
    stmt.free();
    return row;
  }
  stmt.free();
  return null;
}

function createUser(username, email, passwordHash, role = 'trainee', intensity = 'standard', lang = 'en') {
  db.run("INSERT INTO users (username, email, password_hash, role, intensity, preferred_lang) VALUES (?, ?, ?, ?, ?, ?)",
    [username, email, passwordHash, role, intensity, lang]);
  save();
  return getUser(username);
}

function updateUserSettings(userId, intensity, lang) {
  db.run("UPDATE users SET intensity = ?, preferred_lang = ? WHERE id = ?", [intensity, lang, userId]);
  save();
}

function updatePassword(userId, passwordHash) {
  db.run("UPDATE users SET password_hash = ? WHERE id = ?", [passwordHash, userId]);
  save();
}

function saveProgress(userId, weekNumber, trackName, reflection) {
  const now = new Date().toISOString();
  db.run(`INSERT OR REPLACE INTO progress (user_id, week_number, track_name, completed, reflection, completed_at)
    VALUES (?, ?, ?, 1, ?, ?)`, [userId, weekNumber, trackName, reflection, now]);
  save();
  return { completed_at: now };
}

function deleteProgress(userId, weekNumber, trackName) {
  db.run("DELETE FROM progress WHERE user_id = ? AND week_number = ? AND track_name = ?",
    [userId, weekNumber, trackName]);
  save();
}

function getWeekProgress(userId, weekNumber) {
  const results = db.exec(
    "SELECT track_name, completed, reflection, completed_at FROM progress WHERE user_id = ? AND week_number = ?",
    [userId, weekNumber]
  );
  if (results.length === 0) return {};
  const map = {};
  results[0].values.forEach(row => {
    map[row[0]] = { completed: row[1] === 1, reflection: row[2], completed_at: row[3] };
  });
  return map;
}

function getAllProgress(userId) {
  const results = db.exec(
    "SELECT week_number, track_name, completed, reflection, completed_at FROM progress WHERE user_id = ? ORDER BY week_number, track_name",
    [userId]
  );
  if (results.length === 0) return [];
  return results[0].values.map(row => ({
    week_number: row[0], track_name: row[1], completed: row[2] === 1, reflection: row[3], completed_at: row[4]
  }));
}

function getProgressSummary(userId) {
  const all = getAllProgress(userId);
  const completed = all.filter(p => p.completed).length;
  const total = 144; // 24 weeks × 6 tracks
  const byTrack = {};
  const byWeek = {};
  all.forEach(p => {
    if (p.completed) {
      byTrack[p.track_name] = (byTrack[p.track_name] || 0) + 1;
      byWeek[p.week_number] = (byWeek[p.week_number] || 0) + 1;
    }
  });

  // Find current week (first week not fully complete)
  let currentWeek = 1;
  for (let w = 1; w <= 24; w++) {
    if ((byWeek[w] || 0) < 6) { currentWeek = w; break; }
    if (w === 24) currentWeek = 24;
  }

  // Streak: count consecutive weeks with at least 1 task done
  let streak = 0;
  const completedWeeks = new Set(all.filter(p => p.completed).map(p => p.week_number));
  for (let w = currentWeek; w >= 1; w--) {
    if (completedWeeks.has(w)) streak++;
    else break;
  }

  // Last activity
  const lastActivity = all.filter(p => p.completed_at).sort((a, b) => b.completed_at.localeCompare(a.completed_at))[0];

  return { completed, total, percent: Math.round((completed / total) * 100), byTrack, byWeek, currentWeek, streak, lastActivity: lastActivity ? lastActivity.completed_at : null };
}

function getAllTrainees() {
  const results = db.exec("SELECT id, username, email, intensity, preferred_lang, created_at FROM users WHERE role = 'trainee' ORDER BY created_at DESC");
  if (results.length === 0) return [];
  return results[0].values.map(row => {
    const user = { id: row[0], username: row[1], email: row[2], intensity: row[3], preferred_lang: row[4], created_at: row[5] };
    user.progress = getProgressSummary(user.id);
    return user;
  });
}

function getRecentReflections(userId, limit = 5) {
  const results = db.exec(
    `SELECT week_number, track_name, reflection, completed_at FROM progress
     WHERE user_id = ? AND completed = 1 ORDER BY completed_at DESC LIMIT ?`,
    [userId, limit]
  );
  if (results.length === 0) return [];
  return results[0].values.map(row => ({
    week_number: row[0], track_name: row[1], reflection: row[2], completed_at: row[3]
  }));
}

module.exports = {
  initialize, save, getUser, getUserById, getUserByEmail, createUser,
  updateUserSettings, updatePassword, saveProgress, deleteProgress,
  getWeekProgress, getAllProgress, getProgressSummary, getAllTrainees, getRecentReflections
};
