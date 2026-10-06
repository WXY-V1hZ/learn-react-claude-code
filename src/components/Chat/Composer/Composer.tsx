import { CornerDownLeft } from "lucide-react";

import "./Composer.css";

export default function Composer() {
  return (
    <div className="composer">
      <textarea
        className="composer-input"
        placeholder="Describe a task or ask a question"
        rows={1}
      />
      <button type="button" className="composer-send" aria-label="发送">
        <CornerDownLeft size={16} strokeWidth={2} />
      </button>
    </div>
  );
}
