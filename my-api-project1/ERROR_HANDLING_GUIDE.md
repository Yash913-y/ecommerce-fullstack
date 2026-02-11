# Error Handling Guide

Your GraphQL API now has a robust error handling system. This guide explains how it works and how to use it.

## Error Classes

### Location: `/errors/AppError.js`

#### 1. **ValidationError** (400)
Used when data validation fails
```javascript
throw new ValidationError('Email is required');
```

**Response:**
```json
{
  "errors": [{
    "message": "Email is required",
    "code": "VALIDATION_ERROR"
  }]
}
```

#### 2. **NotFoundError** (404)
Used when a resource is not found
```javascript
throw new NotFoundError('User');
```

**Response:**
```json
{
  "errors": [{
    "message": "User not found",
    "code": "NOT_FOUND"
  }]
}
```

#### 3. **DuplicateError** (409)
Used when duplicate entries occur
```javascript
throw new DuplicateError('Email');
```

**Response:**
```json
{
  "errors": [{
    "message": "Email already exists",
    "code": "DUPLICATE_ENTRY"
  }]
}
```

#### 4. **UnauthorizedError** (401)
Used for authentication failures
```javascript
throw new UnauthorizedError('Invalid credentials');
```

#### 5. **ForbiddenError** (403)
Used for permission issues
```javascript
throw new ForbiddenError('You cannot access this resource');
```

#### 6. **DatabaseError** (500)
Used for database operation failures
```javascript
throw new DatabaseError('Failed to save user');
```

## Validation Functions

### Location: `/utils/validation.js`

#### validateEmail(email)
Validates email format
```javascript
if (!validateEmail(email)) {
  throw new ValidationError('Invalid email format');
}
```

#### validateUserInput(name, email, age)
Comprehensive user validation
```javascript
const errors = validateUserInput(name, email, age);
if (errors.length > 0) {
  throw new ValidationError(errors.join('; '));
}
```

#### validateMongoId(id)
Validates MongoDB ObjectId format
```javascript
if (!validateMongoId(id)) {
  throw new ValidationError('Invalid user ID format');
}
```

## Error Handling Utilities

### Location: `/utils/errorHandler.js`

#### handleMongooseError(error)
Automatically converts Mongoose errors to AppErrors
```javascript
try {
  await user.save();
} catch (error) {
  handleMongooseError(error);
}
```

Handles:
- **Duplicate key errors** → DuplicateError
- **Validation errors** → ValidationError
- **Cast errors** → ValidationError
- **Other errors** → DatabaseError

#### withErrorHandling(fn)
Wrapper function for async resolvers
```javascript
const createUser = withErrorHandling(async (_, args) => {
  // Your code here
});
```

## Error Response Format

All errors are formatted consistently:

```json
{
  "data": null,
  "errors": [
    {
      "message": "Email is required",
      "code": "VALIDATION_ERROR",
      "extensions": {
        "code": "VALIDATION_ERROR"
      }
    }
  ]
}
```

## Testing Error Scenarios

### Test 1: Invalid Email Format
```json
{
  "query": "mutation { createUser(name: \"John\", email: \"invalid-email\", age: 30) { id name } }"
}
```

**Response:**
```json
{
  "errors": [{
    "message": "Invalid email format",
    "code": "VALIDATION_ERROR"
  }]
}
```

### Test 2: Invalid User ID
```json
{
  "query": "query { user(id: \"invalid-id\") { id name } }"
}
```

**Response:**
```json
{
  "errors": [{
    "message": "Invalid user ID format",
    "code": "VALIDATION_ERROR"
  }]
}
```

### Test 3: Duplicate Email
```json
{
  "query": "mutation { createUser(name: \"John\", email: \"existing@email.com\", age: 30) { id name } }"
}
```

**Response:**
```json
{
  "errors": [{
    "message": "User with this email already exists",
    "code": "DUPLICATE_ENTRY"
  }]
}
```

### Test 4: User Not Found
```json
{
  "query": "query { user(id: \"507f1f77bcf86cd799439011\") { id name } }"
}
```

**Response:**
```json
{
  "errors": [{
    "message": "User not found",
    "code": "NOT_FOUND"
  }]
}
```

### Test 5: Invalid Pagination
```json
{
  "query": "query { users(page: -1, limit: 5) { id name } }"
}
```

**Response:**
```json
{
  "errors": [{
    "message": "Page and limit must be greater than 0",
    "code": "VALIDATION_ERROR"
  }]
}
```

### Test 6: Missing Required Fields
```json
{
  "query": "mutation { createUser(name: \"\", email: \"\", age: 30) { id name } }"
}
```

**Response:**
```json
{
  "errors": [{
    "message": "Name is required and must be a non-empty string; Email is required",
    "code": "VALIDATION_ERROR"
  }]
}
```

## Adding Error Handling to New Resolvers

Template for new resolvers:

```javascript
// In resolvers.js
const myResolver = async (_, { id, input }) => {
  try {
    // Validate input
    if (!validateMongoId(id)) {
      throw new ValidationError('Invalid ID format');
    }

    // Check if resource exists
    const resource = await MyModel.findById(id);
    if (!resource) {
      throw new NotFoundError('Resource');
    }

    // Perform operation
    const result = await resource.update(input);
    return result;

  } catch (error) {
    // Check if it's already a custom error
    if (error.isOperational) {
      throw error;
    }

    // Handle Mongoose errors
    handleMongooseError(error);
  }
};
```

## Development vs Production

**Development Mode** (NODE_ENV=development):
- Includes full stack traces
- Detailed error information
- Introspection enabled

**Production Mode**:
- Limited error details
- No stack traces
- Introspection disabled (set in apolloServer.js)

Set environment variable:
```bash
set NODE_ENV=production
npm run dev
```

## Best Practices

✅ Always validate input before processing  
✅ Use specific error classes for different scenarios  
✅ Log errors for debugging and monitoring  
✅ Provide meaningful error messages  
✅ Never expose sensitive information in errors  
✅ Use error codes for client-side handling  
✅ Validate MongoDB IDs before querying  
✅ Set limits on array operations (e.g., bulk inserts)  

## Common Error Patterns

### Pattern 1: Create with validation
```javascript
createUser: async (_, { name, email, age }) => {
  try {
    const errors = validateUserInput(name, email, age);
    if (errors.length > 0) {
      throw new ValidationError(errors.join('; '));
    }
    return await User.create({ name, email, age });
  } catch (error) {
    if (error.isOperational) throw error;
    handleMongooseError(error);
  }
}
```

### Pattern 2: Fetch with existence check
```javascript
user: async (_, { id }) => {
  try {
    if (!validateMongoId(id)) {
      throw new ValidationError('Invalid ID');
    }
    const user = await User.findById(id);
    if (!user) throw new NotFoundError('User');
    return user;
  } catch (error) {
    if (error.isOperational) throw error;
    handleMongooseError(error);
  }
}
```

### Pattern 3: Update with partial input
```javascript
updateUser: async (_, { id, ...updates }) => {
  try {
    if (!validateMongoId(id)) {
      throw new ValidationError('Invalid ID');
    }
    if (Object.keys(updates).length === 0) {
      throw new ValidationError('At least one field must be updated');
    }
    const user = await User.findByIdAndUpdate(id, updates, { new: true });
    if (!user) throw new NotFoundError('User');
    return user;
  } catch (error) {
    if (error.isOperational) throw error;
    handleMongooseError(error);
  }
}
```

## Troubleshooting

**Q: Getting "Internal Server Error" with no details?**  
A: Set `NODE_ENV=development` to see detailed error messages

**Q: Duplicate errors not being caught?**  
A: Ensure the Mongoose schema has `unique: true` on the field

**Q: Stack traces not showing in production?**  
A: This is expected! Set `NODE_ENV=development` only during debugging

**Q: Custom errors not working?**  
A: Ensure `error.isOperational` check is in place before calling `handleMongooseError()`
