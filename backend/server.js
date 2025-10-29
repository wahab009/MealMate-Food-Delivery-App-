// server.js - entrypoint for the backend API
// Loads .env, connects to MongoDB (if configured), sets up Express and routes.

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables from .env (if present)
dotenv.config();

const app = express();

// Middleware
app.use(cors()); // allow cross-origin requests (dev)
app.use(express.json()); // parse JSON bodies

// Basic ping/test route (imported from routes)
const testRoute = require('./routes/test');
app.use('/api', testRoute);

// Connect to MongoDB if MONGO_URI is provided
const MONGO_URI = process.env.MONGO_URI || '';
if (MONGO_URI) {
  mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));
} else {
  console.log('MONGO_URI not provided; skipping MongoDB connection (use backend/.env.example)');
}

// Start server on port 5000
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});


// Export app for testing (optional)
module.exports = app;
