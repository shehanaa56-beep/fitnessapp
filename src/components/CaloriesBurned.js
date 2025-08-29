import React from "react";

function CaloriesBurned({ steps }) {
  // Example formula: 0.04 calories per step
  const calories = (steps * 0.04).toFixed(2);

  return <div className="calories">🔥 Calories: {calories} kcal</div>;
}

export default CaloriesBurned;

