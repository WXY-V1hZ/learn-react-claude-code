import { CornerDownLeft, Plus } from "lucide-react";

import "./Composer.css";
import { type ChangeEvent, useState } from "react";
import IconButton from "../../../common/IconButton.tsx";

export default function Composer() {
  return (
    <div className="composer">
      <ComposerInput />
      <ActionBar />
    </div>
  );
}

function ComposerInput() {
  const [input, setInput] = useState<string>("");
  const handleInput = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.currentTarget;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  return (
    <div className="composer-input">
      <textarea
        className="composer-text-area scroll-area"
        placeholder="Describe a task or ask a question"
        rows={1}
        onChange={handleInput}
      />
      <button
        type="button"
        className="composer-send-btn"
        aria-label="发送"
        data-filled={!input.trim()}
        disabled={!input.trim()}
      >
        <CornerDownLeft size={16} strokeWidth={2} />
      </button>
    </div>
  );
}

function ActionBar() {
  return (
    <div className="action-bar">
      <IconButton icon={Plus} />
    </div>
  );
}
