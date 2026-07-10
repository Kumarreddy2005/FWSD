// Import the useState Hook from React to manage component state
import { useState } from "react";

// Import Axios to send HTTP requests to the backend
import axios from "axios";

// FeedbackForm component
function FeedbackForm() {

  // State object to store the form input values
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    feedback: ""
  });

  // State to display a success message after successful submission
  const [successMessage, setSuccessMessage] = useState("");

  // State to display an error message if submission fails
  const [errorMessage, setErrorMessage] = useState("");

  // State to track whether the form is currently submitting
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Runs whenever the user types in an input field
  const handleChange = (event) => {

    // Get the name and value of the input field
    const { name, value } = event.target;

    // Update only the field that was changed
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  // Runs when the user submits the form
  const handleSubmit = async (event) => {

    // Prevent the page from refreshing
    event.preventDefault();

    // Clear previous messages
    setSuccessMessage("");
    setErrorMessage("");

    // Show loading state
    setIsSubmitting(true);

    try {

      // Send the form data to the Express backend using Axios
      await axios.post("http://localhost:5000/feedback", formData);

      // Show success message
      setSuccessMessage("Feedback Submitted Successfully");

      // Clear the form after successful submission
      setFormData({
        name: "",
        course: "",
        feedback: ""
      });

    } catch (error) {

      // Display an error message if something goes wrong
      setErrorMessage("Could not submit feedback. Please try again.");

    } finally {

      // Stop the loading state whether success or failure
      setIsSubmitting(false);
    }
  };

  return (

    // Feedback form
    <form className="feedback-form" onSubmit={handleSubmit}>

      {/* Student Name Field */}
      <div className="field-group">
        <label htmlFor="name">Student Name</label>

        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter student name"
          required
        />
      </div>

      {/* Course Field */}
      <div className="field-group">
        <label htmlFor="course">Course</label>

        <input
          id="course"
          name="course"
          type="text"
          value={formData.course}
          onChange={handleChange}
          placeholder="Enter course name"
          required
        />
      </div>

      {/* Feedback Field */}
      <div className="field-group">
        <label htmlFor="feedback">Feedback</label>

        <textarea
          id="feedback"
          name="feedback"
          value={formData.feedback}
          onChange={handleChange}
          placeholder="Write your feedback"
          rows="5"
          required
        />
      </div>

      {/* Submit Button */}
      <button type="submit" disabled={isSubmitting}>
        <span>
          {isSubmitting ? "Submitting..." : "Submit Feedback"}
        </span>
      </button>

      {/* Display success message */}
      {successMessage && (
        <p className="status-message success-message">
          {successMessage}
        </p>
      )}

      {/* Display error message */}
      {errorMessage && (
        <p className="status-message error-message">
          {errorMessage}
        </p>
      )}

    </form>
  );
}

// Export the FeedbackForm component so it can be imported into App.jsx
export default FeedbackForm;

/*
---------------------- Explanation ----------------------

useState()
→ A React Hook used to store and update data inside a component.

formData
→ Stores the student's name, course, and feedback.

setFormData()
→ Updates the form data whenever the user types.

successMessage
→ Displays a success message after feedback is submitted.

errorMessage
→ Displays an error message if the request fails.

isSubmitting
→ Prevents multiple submissions and changes the button text to "Submitting...".

handleChange()
→ Executes whenever the user types in an input field.
→ Updates only the field that changed.

handleSubmit()
→ Executes when the form is submitted.
→ Prevents page refresh.
→ Sends data to the Express backend using Axios.
→ Displays success or error messages.
→ Clears the form after successful submission.

event.preventDefault()
→ Prevents the browser's default form submission behavior (page refresh).

axios.post()
→ Sends an HTTP POST request to:
   http://localhost:5000/feedback

required
→ Makes the input field mandatory.

disabled={isSubmitting}
→ Disables the button while the request is being processed.

Application Flow:

User fills the form
        ↓
handleChange() updates formData
        ↓
User clicks Submit
        ↓
handleSubmit() executes
        ↓
Axios sends data to Express Backend
        ↓
Express validates the data
        ↓
MongoDB Atlas stores the feedback
        ↓
Express sends a response
        ↓
React displays Success/Error message

---------------------------------------------------------
*/