import { useState, useRef } from "react";
import "./stopwatch.css";

const Stopwatch = () => {
  const [time, settime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null); // Fixed typo (intervalfRef -> intervalRef)

  const start = () => {
    if (isRunning) return;
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      settime((prev) => prev + 10);
    }, 10);
  };

  const stop = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    stop();
    settime(0);
  };

  // Time calculations moved out of the start function so they are accessible to the return block
  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000); // Changed 'second' to 'seconds' to match the render
  const hunderths = Math.floor((time % 1000) / 10);
  const pad = (num) => String(num).padStart(2, "0");

  return (
    <div className="stopwatch-container">
      <h1>Dido-stopwatch</h1>
      <div className="stopwatch">
        <div className="time-display">
          <span className="time-unit">{pad(minutes)}</span>
          <span className="colon">:</span>
          <span className="time-unit">{pad(seconds)}</span>
          <span className="colon">:</span>
          <span className="time-unit">{pad(hunderths)}</span>
          <span className="colon"></span>
        </div>
      </div>

      <button onClick={start}>start</button>
      <button onClick={stop}>stop</button>
      <button onClick={reset}>reset</button>
    </div>
  );
};

export default Stopwatch;