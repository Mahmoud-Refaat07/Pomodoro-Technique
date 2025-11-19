import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faForwardStep } from "@fortawesome/free-solid-svg-icons";

import "./PomoCard.css";

const TWENTY_FIVE_MINUTES = 1500000;
const FIVE_MINUTES = 300000;
const FIFTEN_MINUTES = 900000;

const Index = ({ mode, setMode }) => {
  const [timeleft, setTimeleft] = useState(TWENTY_FIVE_MINUTES);
  const [isRunning, setIsRunning] = useState(false);
  const [round, setRound] = useState(1);

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };
  const forwardPomoHandler = () => {
    setTimeleft(0);
  };

  useEffect(() => {
    let timerId;
    if (isRunning) {
      timerId = setTimeout(() => {
        setTimeleft(timeleft - 1000);
      }, 1000);

      return () => {
        clearTimeout(timerId);
      };
    }
  }, [isRunning, timeleft]);

  useEffect(() => {
    if (timeleft <= 0) {
      setIsRunning(false);
      if ((round === 1 || round === 2) && mode === "pomodoro") {
        setMode("short-break");
        setTimeleft(FIVE_MINUTES);
      } else if ((round === 1 || round === 2) && mode === "short-break") {
        setMode("pomodoro");
        setTimeleft(TWENTY_FIVE_MINUTES);
        setRound(round + 1);
      } else if (round === 3 && mode === "pomodoro") {
        setMode("long-break");
        setTimeleft(FIFTEN_MINUTES);
      } else if (round === 3 && mode === "long-break") {
        setMode("pomodoro");
        setTimeleft(TWENTY_FIVE_MINUTES);
        setRound(1);
      }
    }
  }, [mode, round, setMode, timeleft]);

  return (
    <div className="pomo-container">
      <div className={`pomodoro ${mode === "pomodoro" ? "active" : undefined}`}>
        <button
          onClick={() => {
            setMode("pomodoro");
            setTimeleft(TWENTY_FIVE_MINUTES);
            setIsRunning(false);
          }}
        >
          Pomodoro
        </button>
      </div>
      <div
        className={`short-break ${
          mode === "short-break" ? "active" : undefined
        }`}
      >
        <button
          onClick={() => {
            setMode("short-break");
            setTimeleft(FIVE_MINUTES);
            setIsRunning(false);
          }}
        >
          Short Break
        </button>
      </div>
      <div
        className={`long-break ${mode === "long-break" ? "active" : undefined}`}
      >
        <button
          onClick={() => {
            setMode("long-break");
            setTimeleft(FIFTEN_MINUTES);
            setIsRunning(false);
          }}
        >
          Long Break
        </button>
      </div>
      <div className="timer">
        <h2>{formatTime(timeleft)}</h2>
      </div>
      <div className="btn-option">
        <div className="start-btn">
          <button onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? "pause" : "start"}
          </button>
        </div>
        <div className="forward-btn">
          {isRunning && (
            <p className="forward-pomo" onClick={forwardPomoHandler}>
              <FontAwesomeIcon icon={faForwardStep} />
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
