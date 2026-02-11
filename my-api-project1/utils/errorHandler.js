// Error handling utilities for GraphQL

const {
  ValidationError,
  NotFoundError,
  DuplicateError,
  DatabaseError
} = require('../errors/AppError');

/**
 * Parse MongoDB error and convert to meaningful error
 */
const handleMongooseError = (error) => {
  // Duplicate key error
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    throw new DuplicateError(`User with this ${field}`);
  }

  // Validation error
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors)
      .map(err => err.message)
      .join(', ');
    throw new ValidationError(messages);
  }

  // Cast error (invalid MongoDB ID)
  if (error.name === 'CastError') {
    throw new ValidationError('Invalid user ID format');
  }

  throw new DatabaseError(error.message);
};

/**
 * Wrap resolver functions with error handling
 */
const withErrorHandling = (fn) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      // If it's already an AppError, re-throw it
      if (error.isOperational) {
        throw error;
      }

      // Handle Mongoose errors
      if (error.name && error.name.includes('Mongoose')) {
        handleMongooseError(error);
      }

      // Log unexpected errors
      console.error('Unexpected error:', error);

      // Throw generic error for unexpected exceptions
      throw new DatabaseError('An unexpected error occurred');
    }
  };
};

/**
 * Format GraphQL error response
 */
const formatGraphQLError = (error) => {
  return {
    message: error.message,
    code: error.code || 'INTERNAL_SERVER_ERROR',
    statusCode: error.statusCode || 500,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  };
};

module.exports = {
  handleMongooseError,
  withErrorHandling,
  formatGraphQLError
};
