import FeedbackForm from "./FeedbackForm";

function App() {
  return (
    <main className="app">
      <section className="demo-shell">
        <div className="intro-panel">
          <p className="eyebrow">Classroom MERN Demo</p>
          <h1>Student Feedback Form</h1>
          <p className="subtitle">
            A clean example showing how React sends form data to Express and
            stores it in MongoDB Atlas.
          </p>

          <div className="flow-preview" aria-label="Application data flow">
            <span>React</span>
            <span>Axios</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>

          <div className="demo-note">
            <strong>Demo tip</strong>
            <p>
              Submit one response, then open MongoDB Atlas to show the saved
              document in the Feedback collection.
            </p>
          </div>
        </div>

        <div className="form-panel">
          <div className="form-heading">
            <p className="form-kicker">Feedback Entry</p>
            <h2>Share your class feedback</h2>
          </div>

          <FeedbackForm />
        </div>
      </section>
    </main>
  );
}

export default App;
