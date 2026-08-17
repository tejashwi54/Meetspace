const AppError = require('../middleware/AppError');

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

const OPENING_TIME = '08:00';
const CLOSING_TIME = '20:00';

// India/Asia-Kolkata is UTC+5:30 with no daylight saving, so the offset
// is a fixed constant. This keeps "today" and "current time" validation
// correct regardless of the server's own timezone.
const IST_OFFSET_MINUTES = 5 * 60 + 30;

function getNowInIST() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + IST_OFFSET_MINUTES * 60000);
}

function todayInIST() {
  const ist = getNowInIST();
  const yyyy = ist.getFullYear();
  const mm = String(ist.getMonth() + 1).padStart(2, '0');
  const dd = String(ist.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function currentTimeInIST() {
  const ist = getNowInIST();
  const hh = String(ist.getHours()).padStart(2, '0');
  const mm = String(ist.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function isValidDateFormat(value) {
  if (typeof value !== 'string' || !DATE_REGEX.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

function isValidTimeFormat(value) {
  return typeof value === 'string' && TIME_REGEX.test(value);
}

/**
 * Validates the incoming booking payload for POST /api/bookings.
 * Throws AppError(400, ...) on the first failing rule.
 * Returns the normalized { date, startTime, endTime, roomId, title }.
 */
function validateBookingInput(body) {
  const { date, startTime, endTime, title } = body;
  let { roomId } = body;

  if (!date) {
    throw new AppError(400, 'MISSING_DATE', 'Date is required.');
  }
  if (!isValidDateFormat(date)) {
    throw new AppError(400, 'INVALID_DATE_FORMAT', 'Date must be in YYYY-MM-DD format.');
  }

  if (!startTime) {
    throw new AppError(400, 'MISSING_START_TIME', 'Start time is required.');
  }
  if (!isValidTimeFormat(startTime)) {
    throw new AppError(400, 'INVALID_TIME_FORMAT', 'Start time must be in HH:mm format.');
  }

  if (!endTime) {
    throw new AppError(400, 'MISSING_END_TIME', 'End time is required.');
  }
  if (!isValidTimeFormat(endTime)) {
    throw new AppError(400, 'INVALID_TIME_FORMAT', 'End time must be in HH:mm format.');
  }

  if (endTime === startTime) {
    throw new AppError(400, 'INVALID_TIME_RANGE', 'End time must be later than start time.');
  }
  if (endTime < startTime) {
    throw new AppError(400, 'INVALID_TIME_RANGE', 'End time must be later than start time.');
  }

  if (startTime < OPENING_TIME || endTime > CLOSING_TIME) {
    throw new AppError(
      400,
      'OUTSIDE_BOOKING_HOURS',
      'Bookings are only allowed between 08:00 and 20:00.'
    );
  }

  const today = todayInIST();
  if (date < today) {
    throw new AppError(400, 'PAST_DATE', 'You cannot book a date in the past.');
  }
  if (date === today) {
    const nowTime = currentTimeInIST();
    if (startTime < nowTime) {
      throw new AppError(400, 'PAST_TIME', 'You cannot book a time slot that has already passed.');
    }
  }

  // roomId may be a number, a numeric string, or null (auto-assign).
  if (roomId !== null && roomId !== undefined && roomId !== '') {
    const parsed = Number(roomId);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      throw new AppError(400, 'INVALID_ROOM_ID', 'roomId must be a positive number or null.');
    }
    roomId = parsed;
  } else {
    roomId = null;
  }

  const normalizedTitle = typeof title === 'string' && title.trim() !== '' ? title.trim() : null;

  return { date, startTime, endTime, roomId, title: normalizedTitle };
}

function isValidDateQueryParam(value) {
  return isValidDateFormat(value);
}

module.exports = {
  validateBookingInput,
  isValidDateQueryParam,
  isValidTimeFormat,
  isValidDateFormat,
};
