// Import required packages
const express = require("express");          // Express framework to create the server and APIs
const mongoose = require("mongoose");        // Mongoose to connect and interact with MongoDB
const cors = require("cors");                // Allows frontend and backend to communicate (Cross-Origin Resource Sharing)
const dotenv = require("dotenv");            // Loads environment variables from the .env file
const Feedback = require("./models/Feedback"); // Import the Feedback model

// Load environment variables from .env
dotenv.config();

// Create an Express application
const app = express();

// Define the port number on which the server will run
const PORT = 5000;

// Middleware

// Enable CORS so that the React frontend can access this backend
app.use(cors());

// Parse incoming JSON requests and make them available in req.body
app.use(express.json());

// Connect to MongoDB Atlas using the connection string stored in .env
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    // Runs if the database connection is successful
    console.log("Connected to MongoDB Atlas");
  })
  .catch((error) => {
    // Runs if the database connection fails
    console.error("MongoDB connection error:", error.message);
  });

// Default route to check whether the backend server is running
app.get("/", (req, res) => {
  res.json({
    message: "Student Feedback Form backend is running"
  });
});

// Route to receive feedback from the frontend
app.post("/feedback", async (req, res) => {
  try {
    // Extract the submitted data from the request body
    const { name, course, feedback } = req.body;

    // Validate that all required fields are provided
    if (!name || !course || !feedback) {
      return res.status(400).json({
        success: false,
        message: "Name, course, and feedback are required."
      });
    }

    // Create a new Feedback document using the received data
    const newFeedback = new Feedback({
      name,
      course,
      feedback
    });

    // Save the feedback document into MongoDB Atlas
    await newFeedback.save();

    // Send a success response to the frontend
    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully"
    });

  } catch (error) {
    // Handle any errors that occur while saving the feedback
    return res.status(500).json({
      success: false,
      message: "Failed to submit feedback",
      error: error.message
    });
  }
});

// Start the Express server and listen for incoming requests
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});