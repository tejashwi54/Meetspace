const pool = require('../db/pool');

function toApiShape(row) {
  return {
    id: row.id,
    roomId: row.room_id,
    date: row.booking_date, // kept as 'YYYY-MM-DD' string, see db/pool.js type parser
    startTime: row.start_time.slice(0, 5),
    endTime: row.end_time.slice(0, 5),
    status: row.status,
    title: row.title,
  };
}

// Only CONFIRMED bookings for the given date are returned, since cancelled
// bookings must not block/appear as occupying a slot.
async function getConfirmedBookingsByDate(date, client = pool) {
  const { rows } = await client.query(
    `SELECT id, room_id, booking_date, start_time, end_time, status, title
     FROM bookings
     WHERE booking_date = $1 AND status = 'CONFIRMED'
     ORDER BY start_time ASC`,
    [date]
  );
  return rows.map(toApiShape);
}

// Locks the room row so concurrent requests for the SAME room are serialized.
// This must be called inside an open transaction (client from pool.connect()).
async function lockRoomForUpdate(roomId, client) {
  const { rows } = await client.query('SELECT id FROM rooms WHERE id = $1 FOR UPDATE', [roomId]);
  return rows[0] || null;
}

// Checks whether a CONFIRMED booking already overlaps the given room/date/time.
// existing.startTime < new.endTime AND existing.endTime > new.startTime
async function hasOverlap(roomId, date, startTime, endTime, client) {
  const { rows } = await client.query(
    `SELECT 1 FROM bookings
     WHERE room_id = $1
       AND booking_date = $2
       AND status = 'CONFIRMED'
       AND start_time < $4
       AND end_time > $3
     LIMIT 1`,
    [roomId, date, startTime, endTime]
  );
  return rows.length > 0;
}

async function insertBooking({ roomId, date, startTime, endTime, title }, client) {
  const { rows } = await client.query(
    `INSERT INTO bookings (room_id, booking_date, start_time, end_time, title, status)
     VALUES ($1, $2, $3, $4, $5, 'CONFIRMED')
     RETURNING id, room_id, booking_date, start_time, end_time, status, title`,
    [roomId, date, startTime, endTime, title]
  );
  return toApiShape(rows[0]);
}

async function getBookingById(id, client = pool) {
  const { rows } = await client.query(
    `SELECT id, room_id, booking_date, start_time, end_time, status, title
     FROM bookings WHERE id = $1`,
    [id]
  );
  return rows[0] ? toApiShape(rows[0]) : null;
}

// Soft-cancel: sets status = CANCELLED so the slot is freed up again.
async function cancelBooking(id, client = pool) {
  const { rows } = await client.query(
    `UPDATE bookings
     SET status = 'CANCELLED', updated_at = NOW()
     WHERE id = $1 AND status = 'CONFIRMED'
     RETURNING id`,
    [id]
  );
  return rows.length > 0;
}

async function bookingExists(id, client = pool) {
  const { rows } = await client.query('SELECT id, status FROM bookings WHERE id = $1', [id]);
  return rows[0] || null;
}

module.exports = {
  getConfirmedBookingsByDate,
  lockRoomForUpdate,
  hasOverlap,
  insertBooking,
  getBookingById,
  cancelBooking,
  bookingExists,
};
