import { CornerDownLeft } from "lucide-react";

import "./Composer.css";
import { type ChangeEvent, useState } from "react";

export default function Composer() {
  const [input, setInput] = useState<string>("");
  const handleInput = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.currentTarget;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  return (
    <div className="composer">
      <textarea
        className="composer-input"
        placeholder="Describe a task or ask a question"
        rows={1}
        onChange={handleInput}
      />
      <button
        type="button"
        className="composer-send"
        aria-label="发送"
        data-filled={input.trim() !== ""}
      >
        <CornerDownLeft size={16} strokeWidth={2} />
      </button>
    </div>
  );
}
