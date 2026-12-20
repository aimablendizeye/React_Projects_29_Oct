// challenge 1 

import { useState, useEffect } from "react";

export default function Day1() {
  const [count, setCount] = useState(0);

  useEffect(() => {
  
    function handleKey (e) {
        if (e.key === "Enter") {
            // e.preventDefault()
             setCount((c) => c + 1)
   
        }
        else if (e.key ==="Backspace") {
               setCount((c) => Math.max (0, c-1));
        }

        else if (e.key === "Escape") {
         setCount(0);
        }
     }

    // Listening on window means shortcuts work no matter what has focus
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div>
      <h1>{count}</h1>
      <p>{count % 2 === 0 ? "Even" : "Odd"}</p>
      <button onClick={() => setCount((c) => c + 5)}>+5</button>
      <p>Enter: +1 | Backspace: -1 | Escape: reset</p>
    </div>
  );
}



//  challenge 2


import { useState, useEffect, useRef } from "react";

function usePrevious(value) {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

export default function Day1() {
  const [current, setCurrent] = useState("");
  const [changes, setChanges] = useState(0);
  const previous = usePrevious(current) ?? "";

  function handleChange(e) {
    setCurrent(e.target.value);
    setChanges(changes + 1);
  }

  let comparison = "-";
  if (changes > 0) {
    if (current.length > previous.length) comparison = "Longer";
    else if (current.length < previous.length) comparison = "Shorter";
    else comparison = "Same length";
  }

  return (
    <div>
      <input value={current} onChange={handleChange} placeholder="Type here" />
      <p>Current: {current || "-"}</p>
      <p>Previous: {previous || "-"}</p>
      <p>Changes: {changes}</p>
      <p>Compared to previous: {comparison}</p>
    </div>
  );
}