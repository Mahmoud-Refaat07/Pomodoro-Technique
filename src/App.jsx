import React, { useState } from "react";
import Header from "./components/Header";
import PomoCard from "./components/PomoCard";

import "./App.css";

const App = () => {
  const [mode, setMode] = useState("pomodoro");

  return (
    <div
      className={`main ${
        mode === "pomodoro" ? "red" : mode === "short-break" ? "green" : "blue"
      }`}
    >
      <div className={`main-container ${mode}`}>
        <Header />
        <PomoCard mode={mode} setMode={setMode} />
      </div>
    </div>
  );
};

export default App;
