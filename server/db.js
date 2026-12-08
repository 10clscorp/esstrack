import { DatabaseSync } from 'node:sqlite'
import bcrypt from 'bcryptjs'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, 'data')
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const dbPath = path.join(dataDir, 'esstrack.db')
export const db = new DatabaseSync(dbPath)

db.exec('PRAGMA journal_mode = WAL;')
db.exec('PRAGMA foreign_keys = ON;')

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      email TEXT UNIQUE,
      role TEXT DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  const count = db.prepare('SELECT COUNT(*) as c FROM users').get()
  if (count.c === 0) {
    const adminUser = process.env.ADMIN_USER || 'admin'
    const adminPass = process.env.ADMIN_PASSWORD || 'esspl@2026'
    const hash = bcrypt.hashSync(adminPass, 10)
    db.prepare('INSERT INTO users (id, username, password_hash, email, role) VALUES (?, ?, ?, ?, ?)')
      .run('usr_admin_1', adminUser, hash, 'admin@esstrack.pk', 'admin')
    console.log(`✓ Default admin user "${adminUser}" created`)
  }

  console.log(`✓ ESS-Track SQLite database ready at ${dbPath}`)
}
