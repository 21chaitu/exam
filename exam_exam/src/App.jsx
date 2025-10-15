import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Hello from Alice  and Bob !</h1>
      <p>
        This is the final merged version after resolving Git conflicts between
        feature1 and feature2 branches.
      </p>

      <div className="feature-section">
        <div className="feature-box">
          <h2>Feature 1 (Alice)</h2>
          <p>Alice added her personalized greeting in this section.</p>
        </div>

        <div className="feature-box">
          <h2>Feature 2 (Bob)</h2>
          <p>Bob added his own style and message here.</p>
        </div>
      </div>

      <footer>
        <p>Merge conflict resolved successfully in App.jsx and App.css</p>
      </footer>
    </div>
  );
}

export default App;
