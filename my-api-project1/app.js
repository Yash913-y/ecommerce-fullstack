// app.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');

const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorHandler');
const { setupGraphQL } = require('./graphql/apolloServer');

const app = express();

// Connect to database (skip in test environment)
if (process.env.NODE_ENV !== 'test') {
  connectDB();
}

// Middlewares
app.use(cors());
app.use(express.json());

// Session and Passport (only in non-test environments)
if (process.env.NODE_ENV !== 'test') {
  app.use(session({
    secret: process.env.SESSION_SECRET || 'test-secret',
    resave: false,
    saveUninitialized: false
  }));
  
  app.use(passport.initialize());
  app.use(passport.session());

  // Initialize Google OAuth only if credentials exist
  if (process.env.CLIENT_ID && process.env.CLIENT_SECRET) {
    const GoogleStrategy = require('passport-google-oauthtoken').Strategy;
    
    passport.use(new GoogleStrategy({
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL || "/auth/google/callback"
    }, (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    }));
  }
}

// Routes
app.use('/user', userRoutes);
app.use('/auth', authRoutes);

// Setup GraphQL
const initializeGraphQL = async () => {
  await setupGraphQL(app);
};

// Error handler
app.use(errorHandler);

module.exports = { app, initializeGraphQL };