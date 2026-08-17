const AppError = require('./AppError');

// 404 handler for unknown routes.
function notFoundHandler(req, res) {
  res.status(404).json({
    message: 'The requested resource could not be found.',
    code: 'ROUTE_NOT_FOUND',
  });
}

// Centralized error handler. Must be registered last, after all routes.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
      code: err.code,
    });
  }

  // PostgreSQL exclusion constraint violation (23P01) is our safety net
  // against race conditions that slip past the application-level overlap
  // check. Translate it into the same 409 contract the frontend expects.
  if (err.code === '23P01') {
    return res.status(409).json({
      message: 'That room is already booked for the selected time.',
      code: 'BOOKING_CONFLICT',
    });
  }

  // Never leak stack traces or raw DB errors to the frontend.
  // eslint-disable-next-line no-console
  console.error('Unhandled error:', err);
  return res.status(500).json({
    message: 'Something went wrong. Please try again.',
    code: 'INTERNAL_SERVER_ERROR',
  });
}

module.exports = { notFoundHandler, errorHandler };
