
import { useState } from "react";

export default function Challenge5() {
  const [now, setNow] = useState("");
  const [before, setBefore] = useState("");

  function handleChange(e) {
    setBefore(now);
    setNow(e.target.value);
  }

  return (
    <div>
      <input value={now} onChange={handleChange} placeholder="Type here" />
      <p>Now: {now}</p>
      <p>Changed from: {before || "-"}</p>
      
    </div>
  );
}
