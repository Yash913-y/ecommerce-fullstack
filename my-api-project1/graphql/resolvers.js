const User = require('../models/User');
const {
  ValidationError,
  NotFoundError,
  DuplicateError,
  DatabaseError
} = require('../errors/AppError');
const { validateUserInput, validateMongoId } = require('../utils/validation');
const { handleMongooseError } = require('../utils/errorHandler');

const resolvers = {
  Query: {
    // Get all users with optional pagination
    users: async (_, { page = 1, limit = 5 }) => {
      try {
        // Validate pagination parameters
        if (page < 1 || limit < 1) {
          throw new ValidationError('Page and limit must be greater than 0');
        }

        if (limit > 100) {
          throw new ValidationError('Limit cannot exceed 100');
        }

        const skipAmount = (page - 1) * limit;
        const users = await User.find()
          .skip(skipAmount)
          .limit(limit)
          .lean();
        
        return users;
      } catch (error) {
        if (error.isOperational) throw error;
        handleMongooseError(error);
      }
    },

    // Get a single user by ID
    user: async (_, { id }) => {
      try {
        // Validate MongoDB ID format
        if (!validateMongoId(id)) {
          throw new ValidationError('Invalid user ID format');
        }

        const user = await User.findById(id).lean();
        if (!user) {
          throw new NotFoundError('User');
        }
        return user;
      } catch (error) {
        if (error.isOperational) throw error;
        handleMongooseError(error);
      }
    },

    // Get all users without pagination
    allUsers: async () => {
      try {
        const users = await User.find().lean();
        return users;
      } catch (error) {
        if (error.isOperational) throw error;
        handleMongooseError(error);
      }
    }
  },

  Mutation: {
    // Create a single user
    createUser: async (_, { name, email, age }) => {
      try {
        // Validate input
        const validationErrors = validateUserInput(name, email, age);
        if (validationErrors.length > 0) {
          throw new ValidationError(validationErrors.join('; '));
        }

        const newUser = new User({ name, email, age });
        await newUser.save();
        return newUser;
      } catch (error) {
        if (error.isOperational) throw error;
        handleMongooseError(error);
      }
    },

    // Create multiple users at once
    bulkCreateUsers: async (_, { users }) => {
      try {
        // Validate input array
        if (!Array.isArray(users) || users.length === 0) {
          throw new ValidationError('Users must be a non-empty array');
        }

        if (users.length > 100) {
          throw new ValidationError('Cannot create more than 100 users at once');
        }

        // Validate each user
        users.forEach((user, index) => {
          const validationErrors = validateUserInput(user.name, user.email, user.age);
          if (validationErrors.length > 0) {
            throw new ValidationError(`User at index ${index}: ${validationErrors.join('; ')}`);
          }
        });

        const createdUsers = await User.insertMany(users);
        return createdUsers;
      } catch (error) {
        if (error.isOperational) throw error;
        handleMongooseError(error);
      }
    },

    // Update user by ID
    updateUser: async (_, { id, name, email, age }) => {
      try {
        // Validate MongoDB ID
        if (!validateMongoId(id)) {
          throw new ValidationError('Invalid user ID format');
        }

        // Check if at least one field is provided
        if (name === undefined && email === undefined && age === undefined) {
          throw new ValidationError('At least one field (name, email, or age) must be provided for update');
        }

        // Validate update data
        if (name) {
          const nameError = validateUserInput(name, 'dummy@email.com', null);
          if (nameError.length > 0) {
            throw new ValidationError(nameError[0]);
          }
        }

        if (email) {
          const emailError = validateUserInput('dummy', email, null);
          if (emailError.length > 0) {
            throw new ValidationError(emailError[0]);
          }
        }

        if (age !== undefined && age !== null) {
          const ageError = validateUserInput('dummy', 'dummy@email.com', age);
          if (ageError.length > 0) {
            throw new ValidationError(ageError[2]);
          }
        }

        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (email !== undefined) updateData.email = email;
        if (age !== undefined) updateData.age = age;

        const updatedUser = await User.findByIdAndUpdate(
          id,
          updateData,
          { new: true, runValidators: true }
        );

        if (!updatedUser) {
          throw new NotFoundError('User');
        }

        return updatedUser;
      } catch (error) {
        if (error.isOperational) throw error;
        handleMongooseError(error);
      }
    },

    // Delete user by ID
    deleteUser: async (_, { id }) => {
      try {
        // Validate MongoDB ID
        if (!validateMongoId(id)) {
          throw new ValidationError('Invalid user ID format');
        }

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
          return {
            success: false,
            message: 'User not found'
          };
        }

        return {
          success: true,
          message: `User deleted successfully`
        };
      } catch (error) {
        if (error.isOperational) {
          return {
            success: false,
            message: error.message
          };
        }

        try {
          handleMongooseError(error);
        } catch (handledError) {
          return {
            success: false,
            message: handledError.message
          };
        }
      }
    }
  }
};

module.exports = resolvers;
