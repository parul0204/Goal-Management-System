const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');

const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();

// Database Connection
connectDB();

const app = express();

/* =========================================================
   SECURITY + MIDDLEWARE
========================================================= */

app.use(helmet());

/* =========================================================
   CORS CONFIGURATION
   FIXED FOR:
   - Localhost frontend
   - Vercel deployed frontend
========================================================= */

app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://goal-management-system.vercel.app'
    ],
    credentials: true
  })
);

/* =========================================================
   BODY PARSER
========================================================= */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================================================
   HEALTH CHECK ROUTE
========================================================= */

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message:
      'GoalSphere Backend API Running Successfully 🚀'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'HEALTHY',
    uptime: process.uptime()
  });
});

/* =========================================================
   MAIN API ROUTES
========================================================= */

app.use(
  '/api/auth',
  require('./routes/authRoutes')
);

app.use(
  '/api/goals',
  require('./routes/goalRoutes')
);

app.use(
  '/api/check-ins',
  require('./routes/checkInRoutes')
);

app.use(
  '/api/reports',
  require('./routes/reportRoutes')
);

/* =========================================================
   404 HANDLER
========================================================= */

app.use((req, res, next) => {
  res.status(404);

  next(
    new Error(
      `API route not found → [${req.method}] ${req.originalUrl}`
    )
  );
});

/* =========================================================
   GLOBAL ERROR HANDLER
========================================================= */

app.use(errorHandler);

/* =========================================================
   SERVER START
========================================================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 GoalSphere backend running securely on port ${PORT}`
  );
});