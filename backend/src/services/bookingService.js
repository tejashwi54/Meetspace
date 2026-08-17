const pool = require('../db/pool');
const AppError = require('../middleware/AppError');
const roomRepository = require('../repositories/roomRepository');
const bookingRepository = require('../repositories/bookingRepository');

async function listBookingsByDate(date) {
  return bookingRepository.getConfirmedBookingsByDate(date);
}

/**
 * Attempts to create a CONFIRMED booking for a single, specific room inside
 * its own transaction. Returns the created booking, or null if the room
 * turned out to be unavailable (caller decides what to do next).
 *
 * Concurrency safety comes from two layers:
 *  1. `SELECT ... FOR UPDATE` on the room row serializes concurrent attempts
 *     for the SAME room, so the overlap check below always sees committed data.
 *  2. A database EXCLUDE constraint (see schema.sql) is the final safety net
 *     in case two transactions somehow race past the lock.
 */
async function tryBookRoom(roomId, { date, startTime, endTime, title }) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const room = await bookingRepository.lockRoomForUpdate(roomId, client);
    if (!room) {
      await client.query('ROLLBACK');
      return { booked: null, roomMissing: true };
    }

    const overlap = await bookingRepository.hasOverlap(roomId, date, startTime, endTime, client);
    if (overlap) {
      await client.query('ROLLBACK');
      return { booked: null, roomMissing: false };
    }

    const booking = await bookingRepository.insertBooking(
      { roomId, date, startTime, endTime, title },
      client
    );
    await client.query('COMMIT');
    return { booked: booking, roomMissing: false };
  } catch (err) {
    await client.query('ROLLBACK');
    // Exclusion constraint violation = another transaction won the race.
    if (err.code === '23P01') {
      return { booked: null, roomMissing: false };
    }
    throw err;
  } finally {
    client.release();
  }
}

async function createBooking({ date, startTime, endTime, roomId, title }) {
  if (roomId !== null) {
    const room = await roomRepository.getRoomById(roomId);
    if (!room) {
      throw new AppError(400, 'ROOM_NOT_FOUND', 'The selected room does not exist.');
    }

    const result = await tryBookRoom(roomId, { date, startTime, endTime, title });
    if (!result.booked) {
      throw new AppError(
        409,
        'BOOKING_CONFLICT',
        `${room.name} is already booked for the selected time.`
      );
    }
    return result.booked;
  }

  // roomId === null -> auto-assign the first available room, checked in
  // order: Room A, Room B, Room C (i.e. ascending id).
  const rooms = await roomRepository.getAllRooms();
  for (const room of rooms) {
    const result = await tryBookRoom(room.id, { date, startTime, endTime, title });
    if (result.booked) {
      return result.booked;
    }
  }

  throw new AppError(409, 'NO_ROOM_AVAILABLE', 'No meeting room is available for the selected time.');
}

async function cancelBooking(id) {
  const existing = await bookingRepository.bookingExists(id);
  if (!existing) {
    throw new AppError(404, 'BOOKING_NOT_FOUND', 'That booking could not be found.');
  }

  // Already cancelled or successfully cancelled now both count as a
  // successful outcome from the client's point of view: the slot is free.
  if (existing.status === 'CONFIRMED') {
    await bookingRepository.cancelBooking(id);
  }

  return { message: 'Booking cancelled successfully.', code: 'BOOKING_CANCELLED' };
}

module.exports = { listBookingsByDate, createBooking, cancelBooking };
