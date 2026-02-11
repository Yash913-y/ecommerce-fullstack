// Input validation utility functions

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateUserInput = (name, email, age) => {
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required and must be a non-empty string');
  }

  if (!email || typeof email !== 'string') {
    errors.push('Email is required');
  } else if (!validateEmail(email)) {
    errors.push('Invalid email format');
  }

  if (age !== undefined && age !== null) {
    if (typeof age !== 'number' || age < 0 || age > 150) {
      errors.push('Age must be a number between 0 and 150');
    }
  }

  return errors;
};

const validateMongoId = (id) => {
  const mongoIdRegex = /^[0-9a-fA-F]{24}$/;
  return mongoIdRegex.test(id);
};

module.exports = {
  validateEmail,
  validateUserInput,
  validateMongoId
};
