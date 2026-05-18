const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();
connectDB();

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Main App API Routes Setup
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/goals', require('./routes/goalRoutes'));
app.use('/api/check-ins', require('./routes/checkInRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

app.use('/health', (req, res) => res.status(200).json({ status: 'HEALTHY' }));

// Catches all unmatched paths and formats them as standard 404 JSON errors
app.use((req, res, next) => {
  res.status(404);
  next(new Error(`API Resource target route not found - [${req.method}] ${req.originalUrl}`));
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Active core running securely on execution port: ${PORT}`));