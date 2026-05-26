import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="counter-card">
        <h1>React Counter App</h1>

        <div className="count">{count}</div>

        <div className="buttons">
          <button
            className="btn increase"
            onClick={() => setCount(count + 1)}
          >
            Increase
          </button>

          <button
            className="btn decrease"
            onClick={() => setCount(count - 1)}
          >
            Decrease
          </button>

          <button
            className="btn reset"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;