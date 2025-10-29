// routes/test.js
// Simple test route to verify the API is working

const express = require('express');
const router = express.Router();

// GET /api/test => returns a small JSON payload
router.get('/test', (req, res) => {
  res.json({
    success: true,
    message: 'MealMate backend is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
