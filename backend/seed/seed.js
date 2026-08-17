/**
 * Seeds the 3 required rooms: Room A, Room B, Room C.
 * Safe to run multiple times (idempotent via ON CONFLICT).
 * Usage: npm run seed
 */
const pool = require('../src/db/pool');

const ROOMS = ['Room A', 'Room B', 'Room C'];

async function seed() {
  const client = await pool.connect();
  try {
    console.log('Seeding rooms...');
    for (const name of ROOMS) {
      await client.query(
        `INSERT INTO rooms (name) VALUES ($1)
         ON CONFLICT (name) DO NOTHING`,
        [name]
      );
    }
    const { rows } = await client.query('SELECT id, name FROM rooms ORDER BY id ASC');
    console.log('Rooms in database:', rows);
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch((err) => {
  console.error('Seeding failed:', err.message);
  process.exit(1);
});
