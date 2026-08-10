const express = require('express');
const app = express();
const connectDB = require("./config/db");
const port = process.env.PORT || 3000;
const dotenv = require("dotenv");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();

app.use(cors());
app.use(express.json());
app.use("/tasks", taskRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.json({
    message: "Task Manager API is running",
  });
});

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});