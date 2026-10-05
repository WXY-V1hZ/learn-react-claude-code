import { ChevronRight, Plus } from "lucide-react";
import { useState } from "react";

import "./Scopes.css";
import Sessions, { type SessionData } from "./Sessions/Sessions";

type ScopeData = {
  name: string;
  sessions: SessionData[];
};

type ScopeProps = {
  name: string;
  sessions: SessionData[];
  isOpen: boolean;
  onToggle: () => void;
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

export default function Scopes() {
  const [open, setOpen] = useState<string[]>([]);

  const toggle = (name: string) =>
    setOpen((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );

  return (
    <div className="scopes">
      {SCOPES.map(({ name, sessions }) => (
        <Scope
          key={name}
          name={name}
          sessions={sessions}
          isOpen={open.includes(name)}
          onToggle={() => toggle(name)}
        />
      ))}
    </div>
  );
}

function Scope({ name, sessions, isOpen, onToggle }: ScopeProps) {
  return (
    <div className="scope">
      <div className="scope-header">
        <button
          type="button"
          className="scope-header-btn"
          onClick={onToggle}
          aria-expanded={isOpen}
        >
          {name}
          <ChevronRight size={14} strokeWidth={2} className="scope-chevron" />
        </button>
        <button
          type="button"
          className="scope-header-action"
          aria-label={`在 ${name} 中新建会话`}
        >
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </div>

      <div className="scope-sessions" data-open={isOpen}>
        <Sessions sessions={sessions} />
      </div>
    </div>
  );
}
