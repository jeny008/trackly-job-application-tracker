
export function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
}

export function errorHandler(err, req, res, next) {
  let status = res.statusCode >= 400 ? res.statusCode : 500;
  let message = err.message || 'Server error';

  // Handle invalid JSON body
  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON format';
  }

  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors)
      .map(e => e.message)
      .join(', ');
  }

  if (err.code === 11000) {
    status = 409;
    message = 'An account with this email already exists.';
  }

  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid resource ID.';
  }

  res.status(status).json({
    message,
    ...(process.env.NODE_ENV === 'development'
      ? { stack: err.stack }
      : {})
  });
}
