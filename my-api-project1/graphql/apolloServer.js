const { ApolloServer } = require('apollo-server-express');
const typeDefs = require('./typeDefs');
const resolvers = require('./resolvers');
const { formatGraphQLError } = require('../utils/errorHandler');

// Initialize Apollo Server
const createApolloServer = async () => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
    formatError: (err) => {
      // Log errors for debugging
      console.error('GraphQL Error:', err);
      
      // Format the error response
      const formattedError = {
        message: err.message,
        code: err.extensions?.code || 'INTERNAL_SERVER_ERROR',
        ...(process.env.NODE_ENV === 'development' && {
          stacktrace: err.extensions?.stacktrace
        })
      };

      return formattedError;
    },
    // Enable detailed error reporting in development
    debug: process.env.NODE_ENV === 'development'
  });

  await server.start();
  return server;
};

// Middleware to add Apollo Server to Express
const setupGraphQL = async (app) => {
  const server = await createApolloServer();
  
  server.applyMiddleware({ app, path: '/graphql' });

  return server;
};

module.exports = { setupGraphQL, createApolloServer };
