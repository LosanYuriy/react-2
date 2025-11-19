import React from "react";

const Feedback = ({ good, neutral, bad, total, positive }) => {
  return (
    <>
      {total > 0 ? (
        <ul>
          <li>God: {good}</li>
          <li>Neutral: {neutral}</li>
          <li>Bad: {bad}</li>
          <li>Total: {total}</li>
          <li>Positive: {positive}%</li>
        </ul>
      ) : (
        <p>No feedback jet</p>
      )}
    </>
  );
};

export default Feedback;
