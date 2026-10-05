import { Circle, Archive, EllipsisVertical } from "lucide-react";

import "./Sessions.css";

export type SessionStatus = "active" | "archived";

export type SessionData = {
  title: string;
  status: SessionStatus;
};

export default function Sessions({ sessions }: { sessions: SessionData[] }) {
  return (
    <div className="sessions">
      {sessions.map(({ title, status }) => (
        <Session key={title} title={title} status={status} />
      ))}
    </div>
  );
}

function Session({ title, status }: SessionData) {
  return (
    <div className="session">
      <button type="button" className="session-btn">
        <span className="session-icon">
          {status === "active" ? (
            <Circle size={8} strokeWidth={2.5} />
          ) : (
            <Archive size={12} strokeWidth={1.5} />
          )}
        </span>
        {title}
      </button>
      <button type="button" className="session-action" aria-label="更多">
        <EllipsisVertical size={15} strokeWidth={1.5} />
      </button>
    </div>
  );
}
