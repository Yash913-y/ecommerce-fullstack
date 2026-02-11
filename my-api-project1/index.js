require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorHandler');
const { setupGraphQL } = require('./graphql/apolloServer');


const app = express();

connectDB();

app.use(cors({
  origin: ["http://localhost:3001", "http://localhost:3002", "http://localhost:3003"],
  credentials: true
}));

app.use(express.json());
app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

passport.use(new GoogleStrategy({
 clientID:process.env.CLIENT_ID,
 clientSecret:process.env.CLIENT_SECRET,
 callbackURL:"/auth/google/callback"
},
(accessToken,refreshToken,profile,done)=>{
 return done(null,profile);
}));

app.use('/api/users',userRoutes);
app.use('/api/auth',authRoutes);
app.use('/api/products',productRoutes);

app.use(errorHandler);

// Initialize server with GraphQL
const startServer = async () => {
  try {
    // Setup GraphQL Apollo Server
    await setupGraphQL(app);
    
    // Start listening
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`GraphQL endpoint available at http://localhost:${PORT}/graphql`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();