import React, { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [displayMessage, setDisplayMessage] = useState("Hello World");

  const handleClick = () => {
    setDisplayMessage(message);
  };

  return (
    <div className="container">
      <h1>Message Display App</h1>

      <label htmlFor="messageInput">
        Message to Display:
      </label>

      <input
        id="messageInput"
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter a message"
      />

      <button onClick={handleClick}>
        Display Message
      </button>

      <h2>{displayMessage}</h2>
    </div>
  );
}

export default App;