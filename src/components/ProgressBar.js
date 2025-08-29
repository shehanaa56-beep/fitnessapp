import React from "react";

function ProgressBar({ steps, goal }) {
  const progress = Math.min((steps / goal) * 100, 100);

  return (
    <div className="progress-container">
      <div className="progress-label">
        🎯 Progress: {steps}/{goal} steps
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;

