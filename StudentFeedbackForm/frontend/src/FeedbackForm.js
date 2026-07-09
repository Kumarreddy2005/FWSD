import { useState } from "react";
import axios from "axios";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    feedback: ""
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      // React sends data using Axios to the Express backend.
      await axios.post("http://localhost:5000/feedback", formData);

      setSuccessMessage("Feedback Submitted Successfully");
      setFormData({
        name: "",
        course: "",
        feedback: ""
      });
    } catch (error) {
      setErrorMessage("Could not submit feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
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

      <button type="submit" disabled={isSubmitting}>
        <span>{isSubmitting ? "Submitting..." : "Submit Feedback"}</span>
      </button>

      {successMessage && (
        <p className="status-message success-message">{successMessage}</p>
      )}
      {errorMessage && (
        <p className="status-message error-message">{errorMessage}</p>
      )}
    </form>
  );
}

export default FeedbackForm;
