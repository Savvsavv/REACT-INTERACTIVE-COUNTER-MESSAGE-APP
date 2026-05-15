import { useState } from "react";
import "./index";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div className="container">

      {/* TITLE */}
      <h1 className="title">COUNTER APP</h1>

      {/* COUNTER BOX */}
      <div className="counter-box">

        {/* DISPLAY */}
        <div className="display-section">
          <div className="display-circle">
            <span className="count">{count}</span>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="button-section">

          <button
            className="btn left-btn"
            onClick={() => setCount(count - 1)}
          >
            <div className="circle-btn">−</div>
          </button>

          <button
            className="btn"
            onClick={() => setCount(count + 1)}
          >
            <div className="circle-btn">+</div>
          </button>

        </div>
      </div>

      {/* RESET */}
      <button className="reset-btn" onClick={() => setCount(0)}>
        Reset
      </button>

      {/* CONDITIONAL TEXT */}
      {count >= 5 && (
        <p className="goal-text">Goal Reached!</p>
      )}

      {/* MESSAGE TITLE */}
      <h1 className="title message-title">MESSAGE INPUT</h1>

      {/* MESSAGE BOX */}
      <div className="message-box">

        <input
          type="text"
          placeholder="Type something......"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input-box"
        />

        <div className="message-display">
          {message || "Your message appears here......"}
        </div>

      </div>

    </div>
  );
}