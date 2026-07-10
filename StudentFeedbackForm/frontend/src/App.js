// Import the FeedbackForm component.
// This allows App.jsx to display the feedback form.
import FeedbackForm from "./FeedbackForm";

// App is the main component of the React application.
function App() {
  return (
    // Main container for the entire application
    <main className="app">

      {/* Main layout containing the introduction and the feedback form */}
      <section className="demo-shell">

        {/* Left side: Introduction panel */}
        <div className="intro-panel">

          {/* Small heading */}
          <p className="eyebrow">Classroom MERN Demo</p>

          {/* Main title */}
          <h1>Student Feedback Form</h1>

          {/* Short description about the project */}
          <p className="subtitle">
            A clean example showing how React sends form data to Express and
            stores it in MongoDB Atlas.
          </p>

          {/* Shows the data flow of the application */}
          <div className="flow-preview" aria-label="Application data flow">
            <span>React</span>
            <span>Axios</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>

          {/* Demo instructions for presentation */}
          <div className="demo-note">
            <strong>Demo tip</strong>
            <p>
              Submit one response, then open MongoDB Atlas to show the saved
              document in the Feedback collection.
            </p>
          </div>
        </div>

        {/* Right side: Feedback form */}
        <div className="form-panel">

          {/* Heading above the form */}
          <div className="form-heading">
            <p className="form-kicker">Feedback Entry</p>
            <h2>Share your class feedback</h2>
          </div>

          {/* Display the FeedbackForm component */}
          <FeedbackForm />
        </div>
      </section>
    </main>
  );
}

// Export App so it can be used in main.jsx
export default App;