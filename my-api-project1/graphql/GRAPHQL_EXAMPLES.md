# GraphQL Queries and Mutations Examples

Your GraphQL API is now available at: `http://localhost:5000/graphql`

You can test these queries and mutations in Apollo Studio (GraphQL Playground).

## Query Examples

### 1. Get All Users (with pagination)
```graphql
query GetUsers {
  users(page: 1, limit: 5) {
    id
    name
    email
    age
  }
}
```

### 2. Get All Users (without pagination)
```graphql
query GetAllUsers {
  allUsers {
    id
    name
    email
    age
  }
}
```

### 3. Get Single User by ID
```graphql
query GetUser($userId: ID!) {
  user(id: $userId) {
    id
    name
    email
    age
  }
}
```

**Variables:**
```json
{
  "userId": "63f1234567890abcdef12345"
}
```

## Mutation Examples

### 1. Create Single User
```graphql
mutation CreateUser {
  createUser(
    name: "John Doe"
    email: "john@example.com"
    age: 30
  ) {
    id
    name
    email
    age
  }
}
```

### 2. Create Multiple Users (Bulk Insert)
```graphql
mutation BulkCreateUsers {
  bulkCreateUsers(
    users: [
      {
        name: "Alice Smith"
        email: "alice@example.com"
        age: 28
      }
      {
        name: "Bob Johnson"
        email: "bob@example.com"
        age: 35
      }
    ]
  ) {
    id
    name
    email
    age
  }
}
```

### 3. Update User
```graphql
mutation UpdateUser($userId: ID!) {
  updateUser(
    id: $userId
    name: "Jane Doe"
    age: 31
  ) {
    id
    name
    email
    age
  }
}
```

**Variables:**
```json
{
  "userId": "63f1234567890abcdef12345"
}
```

### 4. Delete User
```graphql
mutation DeleteUser($userId: ID!) {
  deleteUser(id: $userId) {
    success
    message
  }
}
```

**Variables:**
```json
{
  "userId": "63f1234567890abcdef12345"
}
```

## Using curl to test GraphQL

### Query Example:
```bash
curl -X POST http://localhost:5000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ users { id name email age } }"
  }'
```

### Mutation Example:
```bash
curl -X POST http://localhost:5000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { createUser(name: \"Test User\", email: \"test@example.com\", age: 25) { id name email age } }"
  }'
```

## Testing with Postman

1. Set request method to **POST**
2. Set URL to: `http://localhost:5000/graphql`
3. In Headers tab, add:
   - Key: `Content-Type`
   - Value: `application/json`
4. In Body tab (raw), paste your GraphQL query
5. Send request

## Apollo Studio Integration

Apollo Studio provides a nice GUI for testing GraphQL queries. When you run the server, you should see Apollo Studio available at `http://localhost:5000/graphql`

You can use it to:
- Write and test queries/mutations
- Explore the schema documentation
- View query results in real-time
