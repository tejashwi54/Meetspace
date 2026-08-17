-- MeetSpace database schema
-- Run via: npm run migrate

CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE IF NOT EXISTS rooms (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL UNIQUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id            SERIAL PRIMARY KEY,
  room_id       INTEGER NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  booking_date  DATE NOT NULL,
  start_time    TIME NOT NULL,
  end_time      TIME NOT NULL,
  title         VARCHAR(255),
  status        VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED'
                  CHECK (status IN ('CONFIRMED', 'CANCELLED')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (end_time > start_time)
);

-- Speeds up the most common query: bookings for a given date (and room)
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings (booking_date);
CREATE INDEX IF NOT EXISTS idx_bookings_room_date ON bookings (room_id, booking_date);

-- Database-level guarantee that two CONFIRMED bookings for the same room
-- can never have overlapping time ranges, even under concurrent requests.
-- This is enforced by Postgres itself (not just application code), so it
-- protects against race conditions that a plain SELECT-then-INSERT cannot.
ALTER TABLE bookings
  DROP CONSTRAINT IF EXISTS no_overlapping_confirmed_bookings;

ALTER TABLE bookings
  ADD CONSTRAINT no_overlapping_confirmed_bookings
  EXCLUDE USING gist (
    room_id WITH =,
    tsrange(
      (booking_date + start_time)::timestamp,
      (booking_date + end_time)::timestamp
    ) WITH &&
  )
  WHERE (status = 'CONFIRMED');
