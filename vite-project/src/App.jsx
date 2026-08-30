import { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h1>{count}</h1>

      <div className="buttons">
        <button className="decrease" onClick={() => setCount(count - 1)}>
          -
        </button>

        <button className="increase" onClick={() => setCount(count + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

export default App;
