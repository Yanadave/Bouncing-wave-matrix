import React, { useState } from "react";
import Grid from "./components/Grid";
import "./App.css";

function App() {
  const [rows, setRows] = useState(15);
  const [cols, setCols] = useState(20);
  const [speed, setSpeed] = useState(50);
  const [mode, setMode] = useState("default"); // default or shape
  const [shape, setShape] = useState(null); // null means default

  const handleShapeClick = (selectedShape) => {
    setShape(selectedShape);
    setMode("shape"); // switch to shape mode
  };

  const handleDefaultClick = () => {
    setShape(null);
    setMode("default");
  };

  return (
    <div className="app-container">
      <h1 className="title">BOUNCING WAVE MATRIX</h1>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="rows">
            Rows: <span>{rows}</span>
          </label>
          <input
            id="rows"
            type="range"
            min="5"
            max="30"
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label htmlFor="cols">
            Columns: <span>{cols}</span>
          </label>
          <input
            id="cols"
            type="range"
            min="10"
            max="50"
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label htmlFor="speed">
            Speed: <span>{speed}</span>
          </label>
          <input
            id="speed"
            type="range"
            min="1"
            max="90"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Mode selection */}
      <div className="mode-controls">
        <button
          className={mode === "default" ? "active" : ""}
          onClick={handleDefaultClick}
        >
          Default Wave
        </button>
      </div>

      {/* Shape selection */}
      <div className="shape-controls">
        <button
          className={shape === "line" ? "active" : ""}
          onClick={() => handleShapeClick("line")}
        >
          Line
        </button>
        <button
          className={shape === "square" ? "active" : ""}
          onClick={() => handleShapeClick("square")}
        >
          Square
        </button>
        <button
          className={shape === "rectangle" ? "active" : ""}
          onClick={() => handleShapeClick("rectangle")}
        >
          Rectangle
        </button>
        <button
          className={shape === "triangle" ? "active" : ""}
          onClick={() => handleShapeClick("triangle")}
        >
          Triangle
        </button>
      </div>

      <Grid
        rows={rows}
        cols={cols}
        speed={speed}
        mode={mode}
        shape={shape}
      />
    </div>
  );
}

export default App;
