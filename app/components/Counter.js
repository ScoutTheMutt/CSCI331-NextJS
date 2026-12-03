"use client";

import { useState } from "react";

// step: how much each click adds. color: button background (set through a prop).
export default function Counter({ step, color }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    const next = count + step;
    setCount(next > 10 ? 0 : next); // reset to 0 once the value exceeds 10
  }

  return (
    <div className="counter">
      <p>Count: {count}</p>
      <button onClick={handleClick} style={{ backgroundColor: color }}>
        +{step}
      </button>
    </div>
  );
}