import { Code, ListChecks } from "lucide-react";
import { useState } from "react";

import "./ModeSelector.css";

type Mode = "cowork" | "code";

export default function ModeSelector() {
  const [mode, setMode] = useState<Mode>("code");
  return (
    <div className="mode-selector" data-mode={mode}>
      <span className="slider" />
      <button
        type="button"
        className="mode"
        aria-pressed={mode === "cowork"}
        onClick={() => setMode("cowork")}
      >
        <ListChecks size={16} strokeWidth={2} />
        Cowork
      </button>
      <button
        type="button"
        className="mode"
        aria-pressed={mode === "code"}
        onClick={() => setMode("code")}
      >
        <Code size={16} strokeWidth={2} />
        Code
      </button>
    </div>
  );
}
