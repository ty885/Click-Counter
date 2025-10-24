import React, { useState } from "react";
import CounterDisplay from "./CounterDisplay";
import CounterControls from "./CounterControls";
import "../App.css";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [animate, setAnimate] = useState(false);

  const handleClick = (type) => {
    setAnimate(true);
    if (type === "increase") setCount((prev) => prev + 1);
    if (type === "decrease") setCount((prev) => prev - 1);
    if (type === "reset") setCount(0);
    setTimeout(() => setAnimate(false), 300);
  };

  const getColor = () => {
    if (count > 0) return "#4CAF50"; // green
    if (count < 0) return "#F44336"; // red
    return "#555"; // neutral gray
  };

  return (
    <div className="container">
      <div className="counter-box">
        <CounterDisplay count={count} animate={animate} color={getColor()} />
        <CounterControls onClick={handleClick} />
      </div>
    </div>
  );
};

export default Counter;
