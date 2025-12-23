import { useState } from "react";
export default function UpdateLiveText() {
  const [text, setText] = useState("");
  const [display, setDisplay] = useState("");
  return (
    <>
    <hr/>
      <div className="container">
        <input
          type="text"
          placeholder="type something..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
        />

        {text && <p>{text}</p>}

      </div>
    </>
  );
}
