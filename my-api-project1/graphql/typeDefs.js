const gql = require('graphql-tag');

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
    createdAt: String
  }

  type Query {
    # Get all users with pagination
    users(page: Int, limit: Int): [User!]!
    
    # Get a single user by ID
    user(id: ID!): User
    
    # Get all users without pagination
    allUsers: [User!]!
  }

  type Mutation {
    # Create a single user
    createUser(name: String!, email: String!, age: Int): User!
    
    # Create multiple users at once
    bulkCreateUsers(users: [UserInput!]!): [User!]!
    
    # Update user by ID
    updateUser(id: ID!, name: String, email: String, age: Int): User
    
    # Delete user by ID
    deleteUser(id: ID!): DeleteResponse!
  }

  input UserInput {
    name: String!
    email: String!
    age: Int
  }

  type DeleteResponse {
    success: Boolean!
    message: String!
  }
`;

module.exports = typeDefs;
