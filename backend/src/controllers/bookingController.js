const bookingService = require('../services/bookingService');
const { validateBookingInput, isValidDateQueryParam } = require('../services/validation');
const AppError = require('../middleware/AppError');

async function getBookings(req, res, next) {
  try {
    const { date } = req.query;

    if (!date) {
      throw new AppError(400, 'MISSING_DATE', 'A date query parameter is required.');
    }
    if (!isValidDateQueryParam(date)) {
      throw new AppError(400, 'INVALID_DATE_FORMAT', 'Date must be in YYYY-MM-DD format.');
    }

    const bookings = await bookingService.listBookingsByDate(date);
    res.status(200).json(bookings);
  } catch (err) {
    next(err);
  }
}

async function createBooking(req, res, next) {
  try {
    const input = validateBookingInput(req.body || {});
    const booking = await bookingService.createBooking(input);
    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
}

async function deleteBooking(req, res, next) {
  try {
    const { id } = req.params;
    const parsedId = Number(id);

    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      throw new AppError(404, 'BOOKING_NOT_FOUND', 'That booking could not be found.');
    }

    const result = await bookingService.cancelBooking(parsedId);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { getBookings, createBooking, deleteBooking };
