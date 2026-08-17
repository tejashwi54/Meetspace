const pool = require('../db/pool');

async function getAllRooms(client = pool) {
  const { rows } = await client.query('SELECT id, name FROM rooms ORDER BY id ASC');
  return rows;
}

async function getRoomById(id, client = pool) {
  const { rows } = await client.query('SELECT id, name FROM rooms WHERE id = $1', [id]);
  return rows[0] || null;
}

module.exports = { getAllRooms, getRoomById };
