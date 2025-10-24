import React from "react";

const CounterDisplay = ({ count, animate, color }) => {
  return (
    <h1
      className={`counter ${animate ? "animate" : ""}`}
      style={{ color }}
    >
      {count}
    </h1>
  );
};

export default CounterDisplay;
