// =================== db.js ===================
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./db.sqlite3", (err) => {
  if (err) {
    console.error("❌ Error al conectar con SQLite:", err.message);
  } else {
    console.log("✅ Conectado a SQLite");

    // Crear tabla users (para administradores y doctores)
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT, -- "admin" o "doctor"
        created_at TEXT DEFAULT (datetime('now'))
      )
    `);
  }
});

module.exports = db;
