import React, { useState } from "react";
import "./App.css";

function App() {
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
        <h1
          className={`counter ${animate ? "animate" : ""}`}
          style={{ color: getColor() }}
        >
          {count}
        </h1>
        <div className="buttons">
          <button className="btn decrease" onClick={() => handleClick("decrease")}>
            Decrease
          </button>
          <button className="btn reset" onClick={() => handleClick("reset")}>
            Reset
          </button>
          <button className="btn increase" onClick={() => handleClick("increase")}>
            Increase
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
