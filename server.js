require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/books');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Parse incoming JSON request bodies.
app.use(express.json());

// Log every incoming request with method, endpoint and date/time.
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// A simple health endpoint helps verify that the server is running.
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Online Bookstore Management API is running.',
    endpoints: '/api/books'
  });
});

app.use('/api/books', bookRoutes);

// JSON response for unknown routes.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Global error handler. Express identifies error middleware by four parameters.
app.use((err, req, res, next) => {
  console.error(err);

  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: Object.values(err.errors).map(item => item.message)
    });
  }

  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID or value format.'
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'A record with this unique value already exists.'
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error.'
  });
});

async function startServer() {
  if (!MONGODB_URI) {
    console.error('MONGODB_URI is missing. Add it to your .env file.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully.');

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.message);
    process.exit(1);
  }
}
const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

startServer();
