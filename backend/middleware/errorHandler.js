// Error Handler Middleware - Centralized error handling
// LLMs should use this for consistent error responses

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error response
  let error = {
    success: false,
    error: 'Internal Server Error'
  };

  // Handle specific error types
  if (err.name === 'ValidationError') {
    error.error = 'Validation Error';
    error.details = err.message;
    return res.status(400).json(error);
  }

  if (err.name === 'CastError') {
    error.error = 'Invalid ID format';
    return res.status(400).json(error);
  }

  // Development vs Production error details
  if (process.env.NODE_ENV === 'development') {
    error.error = err.message;
    error.stack = err.stack;
  }

  res.status(err.status || 500).json(error);
};

module.exports = errorHandler;
