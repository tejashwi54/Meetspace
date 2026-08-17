/**
 * Standardized application error.
 * statusCode -> HTTP status to send.
 * code       -> machine-readable error code the frontend can branch on.
 * message    -> human-readable, safe to display directly.
 */
class AppError extends Error {
  constructor(statusCode, code, message) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

module.exports = AppError;
