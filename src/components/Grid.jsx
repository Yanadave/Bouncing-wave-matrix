import React, { useState, useEffect, useMemo, useRef } from "react";
import Cell from "./Cell";
import "./Grid.css";

const WAVE_WIDTH = 5;          // original wave width
const FADE_TAIL = 4;           // how long the fade tail is
const COLOR_CHANGE_INTERVAL = 3000;

const Grid = ({ rows, cols, speed, mode = "default", shape = null }) => {
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [pos2D, setPos2D] = useState({
    row: Math.floor(rows / 2),
    col: Math.floor(cols / 2),
  });
  const dirRef = useRef({ row: 0, col: 1 });
  const [hue, setHue] = useState(120);

  // Animation loop
  useEffect(() => {
    const tick = () => {
      if (mode === "default") {
        setPosition((prev) => {
          const next = prev + direction;
          if (next >= cols - 1) {
            setDirection(-1);
            return cols - 1;
          }
          if (next <= 0) {
            setDirection(1);
            return 0;
          }
          return next;
        });
      } else if (mode === "shape") {
        setPos2D((prev) => {
          let next = { ...prev };
          let dir = { ...dirRef.current };

          next.col += dir.col;
          next.row += dir.row;

          if (next.col >= cols || next.col < 0) dir.col *= -1;
          if (next.row >= rows || next.row < 0) dir.row *= -1;

          dirRef.current = dir;
          return next;
        });
      }
    };

    const id = setInterval(tick, Math.max(20, 120 - speed));
    return () => clearInterval(id);
  }, [cols, rows, speed, mode, direction]);

  // Hue cycle
  useEffect(() => {
    const id = setInterval(
      () => setHue((h) => (h + 45) % 360),
      COLOR_CHANGE_INTERVAL
    );
    return () => clearInterval(id);
  }, []);

  // Render cells
  const cells = useMemo(() => {
    const gridCells = [];
    const centerRow = Math.floor(rows / 2);
    const centerCol = Math.floor(cols / 2);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let intensity = 0;

        if (mode === "default") {
          // Fade tail calculation
          const distance =
            direction === 1 ? position - c : c - position;
          if (distance >= 0 && distance <= FADE_TAIL) {
            intensity = 1 - distance / (FADE_TAIL + 1);
          }
        } else if (mode === "shape" && shape) {
          const dr = r - pos2D.row;
          const dc = c - pos2D.col;

          if (shape === "line") {
            const dist = Math.abs(dr) + Math.abs(dc);
            if (dist <= WAVE_WIDTH) intensity = 1 - dist / (WAVE_WIDTH + 1);
          }

          if (shape === "square") {
            const max = Math.max(Math.abs(dr), Math.abs(dc));
            if (max <= WAVE_WIDTH) intensity = 1 - max / (WAVE_WIDTH + 1);
          }

          if (shape === "rectangle") {
            if (Math.abs(dr) <= WAVE_WIDTH && Math.abs(dc) <= WAVE_WIDTH * 2) {
              const norm = Math.max(Math.abs(dr), Math.abs(dc) / 2);
              intensity = 1 - norm / (WAVE_WIDTH + 1);
            }
          }

          if (shape === "triangle") {
            if (dr >= 0 && dr <= WAVE_WIDTH) {
              const halfBase = WAVE_WIDTH - dr;
              if (Math.abs(dc) <= halfBase) {
                intensity = 1 - dr / (WAVE_WIDTH + 1);
              }
            }
          }
        }

        const color = `hsl(${hue}, 100%, ${50 * intensity}%)`;
        gridCells.push(<Cell key={`${r}-${c}`} color={color} />);
      }
    }

    return gridCells;
  }, [rows, cols, position, pos2D, direction, hue, mode, shape]);

  return (
    <div
      className="grid-container"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
    >
      {cells}
    </div>
  );
};

export default Grid;
