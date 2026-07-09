const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    course: {
      type: String,
      required: true,
      trim: true
    },
    feedback: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true,
    collection: "Feedback"
  }
);

module.exports = mongoose.model("Feedback", feedbackSchema);
