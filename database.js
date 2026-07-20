const Database = require('better-sqlite3')
const db = new Database('are-you-free.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS availability (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    free_days TEXT NOT NULL
  )
`)

module.exports = db