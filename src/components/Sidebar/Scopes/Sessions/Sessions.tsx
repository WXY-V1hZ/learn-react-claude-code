import { Circle, Archive, EllipsisVertical } from "lucide-react";

import "./Sessions.css";

export type SessionStatus = "active" | "archived";

export type SessionData = {
  title: string;
  status: SessionStatus;
};

type SessionsProps = {
  sessions: SessionData[];
  selected: string | null;
  onSelect: (title: string) => void;
};

export default function Sessions({
  sessions,
  selected,
  onSelect,
}: SessionsProps) {
  return (
    <div className="sessions">
      {sessions.map(({ title, status }) => (
        <div key={title} className="session" aria-current={selected === title}>
          <button
            type="button"
            className="session-btn"
            onClick={() => onSelect(title)}
          >
            <span className="session-icon">
              {status === "active" ? (
                <Circle size={8} strokeWidth={2.5} />
              ) : (
                <Archive size={12} strokeWidth={1.5} />
              )}
            </span>
            <span className="session-title">{title}</span>
          </button>
          <button type="button" className="session-action" aria-label="更多">
            <EllipsisVertical size={14} strokeWidth={1.5} />
          </button>
        </div>
      ))}
    </div>
  );
}
