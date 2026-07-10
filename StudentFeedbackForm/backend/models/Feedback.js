// Import the Mongoose library to define the schema and interact with MongoDB
const mongoose = require("mongoose");

// Create a schema that defines the structure (blueprint) of each feedback document
const feedbackSchema = new mongoose.Schema(
  {
    // Student's name
    name: {
      type: String,      // The value must be a string
      required: true,    // Name is mandatory
      trim: true         // Removes extra spaces before and after the text
    },

    // Student's course
    course: {
      type: String,      // The value must be a string
      required: true,    // Course is mandatory
      trim: true         // Removes extra spaces
    },

    // Student's feedback
    feedback: {
      type: String,      // The value must be a string
      required: true,    // Feedback is mandatory
      trim: true         // Removes extra spaces
    }
  },

  // Additional schema options
  {
    timestamps: true,      // Automatically adds createdAt and updatedAt fields
    collection: "Feedback" // Stores all feedback documents in the "Feedback" collection
  }
);

// Export the Feedback model so it can be used in server.js
// The model acts as a bridge between the Express backend and the MongoDB collection.
module.exports = mongoose.model("Feedback", feedbackSchema);

/*
---------------------- Explanation ----------------------

required: true
→ Ensures the field cannot be left empty.

trim: true
→ Removes unwanted spaces from the beginning and end of the input.

timestamps: true
→ Automatically creates:
   • createdAt → When the document was first created.
   • updatedAt → When the document was last modified.

collection: "Feedback"
→ Specifies that all documents will be stored in the "Feedback" collection in MongoDB Atlas.

Schema
→ Defines the structure (blueprint) of the data.

Model
→ Used to perform database operations like Save, Find, Update, and Delete.
---------------------------------------------------------
*/