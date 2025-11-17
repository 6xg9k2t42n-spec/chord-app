import React, { useState } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [bars, setBars] = useState([]);
  const [loading, setLoading] = useState(false);

  async function analyzeSong() {
    if (!url) return;

    setLoading(true);
    setBars([]);

    try {
      const res = await fetch("YOUR_FIREBASE_FUNCTION_URL_HERE", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ youtubeUrl: url }),
      });

      const data = await res.json();
      setBars(data.bars || []);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  }

  return (
    <div className="App">
      <div className="gradient-bg"></div>

      <div className="glass-panel">

        <h1 className="title">Chord Analyzer</h1>

        <input
          className="input"
          placeholder="Paste YouTube link..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button className="analyze-btn" onClick={analyzeSong}>
          Analyze
        </button>

        {loading && <div className="loading">Analyzing...</div>}

        {bars.length > 0 && (
          <div className="bars-container">
            {bars.map((line, lineIndex) => (
              <div key={lineIndex} className="bar-row">
                {line.map((bar, barIndex) => (
                  <div
                    key={barIndex}
                    className={
                      bar.chords.length === 1
                        ? "bar single"
                        : "bar multi"
                    }
                  >
                    {bar.chords.map((ch, i) => (
                      <span key={i} className="chord">
                        {ch}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
