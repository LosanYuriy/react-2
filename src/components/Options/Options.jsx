import React from "react";

const Options = ({ onReset, onUpdateFeedback, hasReset }) => {
  return (
    <div>
      <button onClick={() => onUpdateFeedback("good")}>Good</button>
      <button onClick={() => onUpdateFeedback("neutral")}>Neutral</button>
      <button onClick={() => onUpdateFeedback("bad")}>Bad</button>
      {hasReset && <button onClick={onReset}>Reset</button>}
    </div>
  );
};

export default Options;
