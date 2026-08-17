/**
 * Creates the database schema (tables, indexes, constraints).
 * Usage: npm run migrate
 */
const fs = require('fs');
const path = require('path');
const pool = require('./pool');

async function migrate() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const client = await pool.connect();
  try {
    console.log('Running schema migration...');
    await client.query(schemaSql);
    console.log('Migration complete. Tables ready: rooms, bookings.');
  } finally {
    client.release();
    await pool.end();
  }
}

migrate().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
