import React, { useState, useEffect } from "react";
import StepsTracker from "./components/StepsTracker";
import CaloriesBurned from "./components/CaloriesBurned";
import ProgressBar from "./components/ProgressBar";
import "./App.css";

function App() {
  const [steps, setSteps] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    const movement = Math.floor(Math.random() * 10); 
    setSteps((prev) => prev + movement);
  }, 1000);

  return () => clearInterval(interval);
}, []);


  return (
    <div className="app">
      <h1>🏃 Fitness & Step Counter</h1>
      <StepsTracker sensorData={steps} />
      <CaloriesBurned steps={steps} />
      <ProgressBar steps={steps} goal={5000} />
    </div>
  );
}

export default App;
