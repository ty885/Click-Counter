import React from "react";

const CounterControls = ({ onClick }) => {
  return (
    <div className="buttons">
      <button className="btn decrease" onClick={() => onClick("decrease")}>
        Decrease
      </button>
      <button className="btn reset" onClick={() => onClick("reset")}>
        Reset
      </button>
      <button className="btn increase" onClick={() => onClick("increase")}>
        Increase
      </button>
    </div>
  );
};

export default CounterControls;
