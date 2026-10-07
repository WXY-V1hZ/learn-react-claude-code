import {
  Archive,
  ChevronRight,
  Circle,
  EllipsisVertical,
  Plus,
  Search,
  SlidersVertical,
} from "lucide-react";
import { useState } from "react";

import "./Scopes.css";

type SessionStatus = "active" | "archived";

type SessionData = {
  title: string;
  status: SessionStatus;
};

type ScopeData = {
  name: string;
  sessions: SessionData[];
};

const SCOPES: ScopeData[] = [
  {
    name: "VIS",
    sessions: [
      { title: "General coding session", status: "archived" },
      { title: "Browser control capability", status: "archived" },
    ],
  },
  {
    name: "my-react-app1",
    sessions: [
      { title: "当前项目概览", status: "active" },
      { title: "侧边栏完善步骤", status: "archived" },
      { title: "复刻页面侧边栏完善", status: "archived" },
      { title: "Test session", status: "archived" },
    ],
  },
  {
    name: "my-react-app2",
    sessions: [
      { title: "当前项目概览", status: "active" },
      { title: "侧边栏完善步骤", status: "archived" },
      { title: "复刻页面侧边栏完善", status: "archived" },
      { title: "Test session", status: "archived" },
    ],
  },
  {
    name: "my-react-app3",
    sessions: [
      { title: "当前项目概览", status: "active" },
      { title: "侧边栏完善步骤", status: "archived" },
      { title: "复刻页面侧边栏完善", status: "archived" },
      { title: "Test session", status: "archived" },
    ],
  },
  {
    name: "my-react-app4",
    sessions: [
      { title: "当前项目概览", status: "active" },
      { title: "侧边栏完善步骤", status: "archived" },
      { title: "复刻页面侧边栏完善", status: "archived" },
      { title: "Test session", status: "archived" },
    ],
  },
  {
    name: "my-react-app5",
    sessions: [
      { title: "当前项目概览", status: "active" },
      { title: "侧边栏完善步骤", status: "archived" },
      { title: "复刻页面侧边栏完善", status: "archived" },
      { title: "Test session", status: "archived" },
    ],
  },
  {
    name: "my-react-app6",
    sessions: [
      { title: "当前项目概览", status: "active" },
      { title: "侧边栏完善步骤", status: "archived" },
      { title: "复刻页面侧边栏完善", status: "archived" },
      { title: "Test session", status: "archived" },
    ],
  },
  { name: "claude-test", sessions: [] },
  { name: "origincloud-user-backend", sessions: [] },
  { name: "ADHA-helper", sessions: [] },
  { name: "AutoVideo", sessions: [] },
  { name: "lada", sessions: [] },
  { name: "resume", sessions: [] },
  { name: "Typedown", sessions: [] },
];

export type SelectedSession = {
  scope: string;
  title: string;
};

type ScopesProps = {
  selected: SelectedSession | null;
  onSelect: (scope: string, title: string) => void;
};

export default function Scopes({ selected, onSelect }: ScopesProps) {
  const [opens, setOpens] = useState<Set<string>>(new Set());

  const toggle = (name: string) => {
    setOpens((oldOpens) => {
      const newOpens = new Set(oldOpens);
      if (newOpens.has(name)) {
        newOpens.delete(name);
      } else {
        newOpens.add(name);
      }
      return newOpens;
    });
  };

  return (
    <div className="scopes">
      {SCOPES.map(({ name, sessions }, index) => (
        <div key={name} className="scope">
          <ScopeHeader
            name={name}
            open={opens.has(name)}
            onToggle={() => toggle(name)}
            showActions={index === 0}
          />
          <div className="scope-sessions" data-open={opens.has(name)}>
            <Sessions
              sessions={sessions}
              selected={selected?.scope === name ? selected.title : null}
              onSelect={(title) => onSelect(name, title)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

type ScopeHeaderProps = {
  name: string;
  open: boolean;
  onToggle: () => void;
  showActions: boolean;
};

function ScopeHeader({ name, open, onToggle, showActions }: ScopeHeaderProps) {
  return (
    <div className="scope-header">
      <button
        type="button"
        className="scope-header-btn"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="scope-header-name">{name}</span>
        <ChevronRight size={14} strokeWidth={2} className="scope-chevron" />
      </button>
      <button
        type="button"
        className="scope-header-action"
        aria-label={`在 ${name} 中新建会话`}
      >
        <Plus size={16} strokeWidth={1.5} />
      </button>
      {showActions && (
        <>
          <button
            type="button"
            className="scope-header-action scope-header-action-other"
            aria-label="搜索"
          >
            <Search size={16} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="scope-header-action scope-header-action-other"
            aria-label="过滤"
          >
            <SlidersVertical size={16} strokeWidth={1.5} />
          </button>
        </>
      )}
    </div>
  );
}

type SessionsProps = {
  sessions: SessionData[];
  selected: string | null;
  onSelect: (title: string) => void;
};

function Sessions({ sessions, selected, onSelect }: SessionsProps) {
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
            <EllipsisVertical size={12} strokeWidth={1.5} />
          </button>
        </div>
      ))}
    </div>
  );
}
