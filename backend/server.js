const express = require('express');
const cors = require('cors');

const collegeRoutes = require('./routes/colleges');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', collegeRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'JEE Mains 2025 College Predictor API - Maharashtra'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});