import { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

  const handleAdd = () => setCounter(counter + 1);
  const handleSubstract = () => setCounter(counter - 1);
  const handleReset = () => setCounter(0);

  return (
    <div className="counter-container">
      <p className="counter-display">Counter : {counter}</p>
      <div className="button-group">
        <button onClick={handleAdd}>Up</button>
        <button onClick={handleSubstract}>Down</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
