import fs from 'fs'
import path from 'path'
import Database from 'better-sqlite3'

const MIGRATIONS_DIR = path.join(__dirname, 'migrations')

export function migrate(database: Database.Database): void {
  // Create the migrations tracker table if it doesn't exist
  database.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL UNIQUE,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  // Read all .sql files sorted by filename
  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql'))
    .sort()

  for (const filename of files) {
    // Skip already-applied migrations (idempotent)
    const already = database
      .prepare('SELECT 1 FROM _migrations WHERE filename = ?')
      .get(filename)

    if (already) continue

    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, filename), 'utf-8')

    // Run each migration in a transaction
    database.transaction(() => {
      database.exec(sql)
      database
        .prepare('INSERT INTO _migrations (filename) VALUES (?)')
        .run(filename)
    })()

    console.log(`[migrate] Applied: ${filename}`)
  }
}
