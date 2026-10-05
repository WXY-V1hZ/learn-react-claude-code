import "./Sidebar.css";

import { ArrowLeft, ArrowRight, Menu, PanelLeft, Code, ListChecks } from "lucide-react";
import { useState } from "react";

import IconButton from "./IconButton";

type Mode = "cowork" | "code";

export default function Sidebar() {
  const [mode, setMode] = useState<Mode>("code");
  return (
    <div className="sidebar-pane">
      <div className="sidebar-top">
        <div className="nav-row">
          <IconButton icon={Menu} aria-label="菜单" />
          <IconButton icon={PanelLeft} aria-label="切换面板" />
          <IconButton icon={ArrowLeft} aria-label="后退" />
          <IconButton icon={ArrowRight} aria-label="前进" />
        </div>
        <div className="segmented" data-mode={mode}>
          <span className="slider" />
          <button
            type="button"
            className="seg"
            aria-pressed={mode === "cowork"}
            onClick={() => setMode("cowork")}
          >
            <ListChecks size={14} strokeWidth={1.5} />
            Cowork
          </button>
          <button
            type="button"
            className="seg"
            aria-pressed={mode === "code"}
            onClick={() => setMode("code")}
          >
            <Code size={14} strokeWidth={1.5} />
            Code
          </button>
        </div>
      </div>
      <div className="sidebar-scroll">{/* E F */}</div>
      <div className="sidebar-foot">{/* G */}</div>
    </div>
  );
}
