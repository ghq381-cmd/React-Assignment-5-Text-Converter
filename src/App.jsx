import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [textCase, setTextCase] = useState("");

  const handleChange = (event) => {
    const inputValue = event.target.value;
    setText(inputValue);
  };

  return (
    <main className="container">
      <div className="converter">

        <div className="header">
          <h1
            onClick={(event) => {
              console.log(event);
              event.target.style.color = "red";
            }}
          >
            Text Case Converter
          </h1>

          <p>Convert your text to uppercase or lowercase instantly.</p>
        </div>

        <div className="input-group">
          <label htmlFor="text">Your Text</label>

          <input
            id="text"
            type="text"
            placeholder="Type or paste your text here..."
            onChange={handleChange}
            value={text}
          />
        </div>

        <div className="buttons">
          <button
            className="uppercase"
            onClick={() => setTextCase("uppercase")}
          >
            Uppercase
          </button>

          <button
            className="lowercase"
            onClick={() => setTextCase("lowercase")}
          >
            Lowercase
          </button>
        </div>

        <div className="result-section">
          <h3>Result</h3>

          <div className="result-box" aria-live="polite">
            {text ? (
              <p style={{ textTransform: textCase }}>{text}</p>
            ) : (
              <span>Your converted text will appear here...</span>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}

export default App;