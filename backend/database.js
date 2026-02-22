import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import bcrypt from 'bcryptjs';

const dbPromise = open({
  filename: './database.sqlite',
  driver: sqlite3.Database
});

export async function initializeDatabase() {
  const db = await dbPromise;

  await db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      position TEXT NOT NULL,
      department TEXT NOT NULL,
      salary REAL NOT NULL,
      date_of_joining TEXT NOT NULL
    )
  `);

  // Optionally create a default admin if none exists
  const adminCount = await db.get('SELECT COUNT(*) as count FROM admins');
  if (adminCount.count === 0) {
    const defaultPassword = await bcrypt.hash('admin123', 10);
    await db.run('INSERT INTO admins (username, password) VALUES (?, ?)', ['admin', defaultPassword]);
    console.log('Default admin created: admin / admin123');
  }

  return db;
}

export { dbPromise };
