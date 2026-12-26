import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../src/config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testDatabase() {
  console.log('Testing connection to PostgreSQL database...');
  console.log(`Host: ${process.env.DB_HOST}, Database: ${process.env.DB_NAME}, User: ${process.env.DB_USER}`);

  try {
    const client = await pool.connect();
    console.log('Successfully connected to PostgreSQL database!');

    // Read migration file
    const migrationPath = path.join(__dirname, '../database/migrations/001_create_services_table.sql');
    if (fs.existsSync(migrationPath)) {
      const migrationSql = fs.readFileSync(migrationPath, 'utf8');
      console.log('Running migration: creating services table...');
      await client.query(migrationSql);
      console.log('Services table created/verified successfully.');
    }

    // Test query
    const res = await client.query('SELECT NOW() as current_time;');
    console.log('Database current time:', res.rows[0].current_time);

    // Check services count
    const countRes = await client.query('SELECT COUNT(*) FROM services;');
    console.log(`Current services count in DB: ${countRes.rows[0].count}`);

    client.release();
    await pool.end();
    console.log('Database test completed successfully.');
  } catch (err) {
    console.error('Database connection or migration test failed:', err.message);
    console.error('Note: If PostgreSQL is hosted remotely or via Unix socket, ensure credentials and host path in .env are correct.');
  }
}

testDatabase();
