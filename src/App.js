import React, { useState } from 'react';
import logo from './images/previewlogo1.png';
import './App.css';

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload

    try {
      const response = await fetch("http://127.0.0.1:8000/check-url", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url: text }) // send the URL to backend
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data); // store backend response
    } catch (error) {
      console.error("Error:", error);
      setResult({ error: "Failed to check URL" });
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} alt="previewlogo1" />
        <h1 className='flex-white text-xl font-semibold mb-0'>
          URL Security
        </h1>
        <h2 className='flex-white text-xl font-semibold mb-0'>
          Check if your URL is safe and secure
        </h2>

        <form onSubmit={handleSubmit} className="form-container">
          <input
            type='text'
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='Enter URL'
            className='text-input'
          />
          <button type='submit' className='submit-button font-bold'>Submit</button>
        </form>

        {result && (
          <div className="result">
            {result.error ? (
              <p style={{ color: "red" }}>{result.error}</p>
            ) : (
              <>
                <p><strong>URL:</strong> {result.url}</p>
                <p><strong>Status:</strong> {result.status}</p>
              </>
            )}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;