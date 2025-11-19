import React from "react";

const ToggleView = ({ view, setView }) => {
  return (
    <div className="toggle">
      <button
        className={view === "cards" ? "active" : ""}
        onClick={() => setView("cards")}
      >
        Card View
      </button>

      <button
        className={view === "table" ? "active" : ""}
        onClick={() => setView("table")}
      >
        Table View
      </button>
    </div>
  );
};

export default ToggleView;
