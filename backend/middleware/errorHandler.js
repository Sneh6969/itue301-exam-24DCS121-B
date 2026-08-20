// Global error-handling middleware.
// Must be registered LAST, after all routes.
// Returns a structured JSON response instead of exposing the raw error stack.
function errorHandler(err, req, res, next) {
  console.error("[ERROR]", err.message);

  // Mongoose validation error -> 400 with a clean, readable message
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: messages,
    });
  }

  // Mongoose duplicate key error (e.g. unique email) -> 400
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];
    return res.status(400).json({
      success: false,
      message: `Duplicate value for field: ${field}`,
    });
  }

  // Mongoose invalid ObjectId / cast error -> 400
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: `Invalid value for field: ${err.path}`,
    });
  }

  // Fallback: unhandled server error -> 500
  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error" : err.message,
  });
}

module.exports = errorHandler;
