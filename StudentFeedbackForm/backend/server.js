const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const Feedback = require("./models/Feedback");

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB Atlas");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Student Feedback Form backend is running" });
});

app.post("/feedback", async (req, res) => {
  try {
    const { name, course, feedback } = req.body;

    if (!name || !course || !feedback) {
      return res.status(400).json({
        success: false,
        message: "Name, course, and feedback are required."
      });
    }

    // Express receives the request from the React frontend.
    const newFeedback = new Feedback({
      name,
      course,
      feedback
    });

    // Mongoose saves the data into MongoDB Atlas.
    await newFeedback.save();

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit feedback",
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
