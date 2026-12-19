
import { useState, useEffect } from "react";

export default function Challenge7() {
  const [text, setText] = useState("");
  const [count, setCount] = useState(0);

  // Only runs when `text` changes, so the counter never touches the title
  useEffect(() => {
    document.title = text || "My App";
  }, [text]);

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a title"
      />
      <button onClick={() => setCount(count + 1)}>+1</button>
      <span> Count: {count}</span>
    </div>
  );
}
