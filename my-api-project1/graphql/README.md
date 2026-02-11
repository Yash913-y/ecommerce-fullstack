# GraphQL Integration Guide

This directory contains all GraphQL-related code for your API.

## Files Overview

### `typeDefs.js`
Defines your GraphQL schema with all types, queries, and mutations.

**Includes:**
- `Query` type: `users`, `user`, `allUsers`
- `Mutation` type: `createUser`, `bulkCreateUsers`, `updateUser`, `deleteUser`
- `User` type: id, name, email, age
- `UserInput` type: for bulk user creation
- `DeleteResponse` type: for delete operation responses

### `resolvers.js`
Contains resolver functions that implement the logic for each Query and Mutation.

**Resolvers:**
- Query resolvers for fetching users
- Mutation resolvers for creating, updating, and deleting users
- Error handling with helpful messages

### `apolloServer.js`
Configures and initializes Apollo Server for Express.

**Features:**
- Creates Apollo Server instance
- Attaches GraphQL to `/graphql` endpoint
- Handles context setup (useful for authentication)
- Custom error formatting

## How GraphQL is Integrated

1. **apollo-server-express** - Apollo Server package for Express integration
2. **graphql** - GraphQL JavaScript library
3. **@apollo/server** - Modern Apollo Server v4

The GraphQL server is initialized in `index.js` before the Express server starts listening.

## Accessing GraphQL

Once you start your server:

```bash
npm run dev    # or npm start
```

GraphQL endpoint will be available at:
```
http://localhost:5000/graphql
```

Apollo Studio (GraphQL IDE) is embedded and available at the same URL.

## Database Integration

All resolvers use your existing MongoDB models and repositories:
- `User` model from `models/User.js`
- Uses Mongoose for database operations

## Error Handling

Errors are caught and formatted nicely:
- Duplicate email validation (unique constraint)
- Not found errors for missing users
- Generic error messages for unexpected failures

## Next Steps

1. **Authentication**: You can add authentication checks in the `context` function in `apolloServer.js`
2. **Subscription Support**: Add real-time capabilities using GraphQL Subscriptions
3. **Middleware**: Add validation middleware for inputs
4. **Testing**: Create GraphQL integration tests using Apollo's testing utilities

See `GRAPHQL_EXAMPLES.md` for query and mutation examples.
