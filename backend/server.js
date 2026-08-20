require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./db");
const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");

const appointmentRoutes = require("./routes/appointments"); // Task 3 - in-memory
const mongoRoutes = require("./routes/mongoRoutes"); // Task 5 - MongoDB/Mongoose

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB (used by /api/v2 routes)
connectDB();

// ----- Global middleware -----
app.use(cors());
app.use(express.json());
app.use(requestLogger); // custom logger, applied globally

// ----- Health check -----
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MedCare Plus API is running",
  });
});

// ----- Task 3: in-memory REST API -----
app.use("/api/v1", appointmentRoutes);

// ----- Task 5: MongoDB/Mongoose REST API -----
app.use("/api/v2", mongoRoutes);

// ----- 404 handler -----
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ----- Global error handler (must be LAST) -----
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[SERVER] MedCare Plus API running on http://localhost:${PORT}`);
});
