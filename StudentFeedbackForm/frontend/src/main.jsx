// Import the React library
import React from "react";

// Import ReactDOM to render React components into the browser
import ReactDOM from "react-dom/client";

// Import the main App component
import App from "./App";

// Import the CSS file for styling the application
import "./App.css";

// Select the <div id="root"> from index.html
// Create a React root and render the App component inside it
ReactDOM.createRoot(document.getElementById("root")).render(

  // StrictMode is a development tool that helps identify potential problems
  // It does not affect the production build
  <React.StrictMode>

    {/* Render the main App component */}
    <App />

  </React.StrictMode>
);

/*
---------------------- Explanation ----------------------

React
→ Core library used to build user interfaces.

ReactDOM
→ Connects React with the browser and renders components.

App
→ The main/root component of the application.

App.css
→ Contains the styles used throughout the application.

document.getElementById("root")
→ Selects the <div id="root"> from index.html.

createRoot()
→ Creates a React root where the application will be rendered.

render()
→ Displays the React components inside the root element.

<React.StrictMode>
→ Helps detect potential issues and follows best practices during development.
   It is only active in development mode.

<App />
→ Displays the main App component, which contains the entire application UI.

Application Flow:

index.html
      ↓
<div id="root"></div>
      ↓
main.jsx
      ↓
<App />
      ↓
FeedbackForm.jsx

---------------------------------------------------------
*/