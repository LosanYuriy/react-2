import { useEffect, useState } from "react";
import "./App.css";
import Discription from "./components/Discription/Discription";
import Options from "./components/Options/Options";
import Feedback from "./components/Feedback/Feedback";

const App = () => {
  const [values, setValues] = useState(() => {
    const sevedFeedback = window.localStorage.getItem("updateValues");
    return sevedFeedback
      ? JSON.parse(sevedFeedback)
      : {
          good: 0,
          neutral: 0,
          bad: 0,
        };
  });

  useEffect(() => {
    window.localStorage.setItem("updateValues", JSON.stringify(values));
  }, [values]);

  const handleReset = () => {
    setValues({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  const updateFeedback = (feedbackType) => {
    setValues((prev) => ({ ...prev, [feedbackType]: prev[feedbackType] + 1 }));
  };

  const totalFeedback = values.good + values.neutral + values.bad;

  const positiveFeedback = Math.round(
    ((values.good + values.neutral) / totalFeedback) * 100
  );

  return (
    <>
      <Discription />
      <Options
        onReset={handleReset}
        onUpdateFeedback={updateFeedback}
        hasReset={totalFeedback > 0}
      />
      <Feedback
        good={values.good}
        neutral={values.neutral}
        bad={values.bad}
        total={totalFeedback}
        positive={positiveFeedback}
      />
    </>
  );
};

export default App;

// const Clicker = ({ value, upClick }) => {
//   return (
//     <>
//       <button onClick={upClick}>Button: </button>
//       {value}
//     </>
//   );
// };

// function App() {
//   const [click, setClick] = useState(0);

//   const hendleClick = () => {
//     setClick(click + 1);
//   };

//   return (
//     <>
//       <Clicker value={click} upClick={hendleClick} />
//       <Clicker value={click} upClick={hendleClick} />
//     </>
//   );
// }

// ------------------------------------

// const App = () => {
//   const [values, setValues] = useState({
//     x: 0,
//     y: 0,
//   });

//   const handleX = () => {
//     setValues({ ...values, x: values.x + 1 });
//   };

//   const handleY = () => {
//     setValues({ ...values, y: values.y + 1 });
//   };

//   return (
//     <>
//       <button onClick={handleX}>Button X</button>
//       <button onClick={handleY}>Button Y</button>
//       <p>
//         X: {values.x} Y: {values.y} X+Y: {values.x + values.y}
//       </p>
//     </>
//   );
// };

// export default App;

// --------------------------------------------

// const App = () => {
//   const [values, setValues] = useState(() => {
//     const savedValues = window.localStorage.getItem("seveValues");
//     if (savedValues !== null) {
//       return JSON.parse(savedValues);
//     }
//     return 0;
//   });

//   const handleOne = () => {
//     setValues(values + 1);
//   };

//   const handleTen = () => {
//     setValues(values + 10);
//   };

//   const handleReset = () => {
//     setValues(0);
//   };

//   useEffect(() => {
//     document.title = `clics: ${values}`;
//   }, [values]);

//   useEffect(() => {
//     window.localStorage.setItem("seveValues", JSON.stringify(values));
//   }, [values]);

//   return (
//     <>
//       <button onClick={handleOne}>Button +1</button>
//       <button onClick={handleTen}>Button +10</button>
//       <button onClick={handleReset}>Reset</button>
//       <p>Number: {values}</p>
//     </>
//   );
// };

// export default App;

// ---------------------------------------
