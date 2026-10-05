import "./Sidebar.css";

import {
  ArrowLeft,
  ArrowRight,
  Menu,
  PanelLeft,
  Code,
  ListChecks,
  Plus,
  Clock,
  Briefcase,
  ChevronDown,
} from "lucide-react";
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
            <ListChecks size={16} strokeWidth={2} />
            Cowork
          </button>
          <button
            type="button"
            className="seg"
            aria-pressed={mode === "code"}
            onClick={() => setMode("code")}
          >
            <Code size={16} strokeWidth={2} />
            Code
          </button>
        </div>
        <div className="sidebar-ctls">
          <button type="button" className="sidebar-ctls-btn">
            <span className="new-btn-icon">
              <Plus size={15} strokeWidth={1.2} />
            </span>
            New
          </button>
          <button type="button" className="sidebar-ctls-btn">
            <Clock size={16} strokeWidth={1.2} />
            Routines
          </button>
          <button type="button" className="sidebar-ctls-btn">
            <Briefcase size={16} strokeWidth={1.2} />
            Customize
          </button>
          <button
            type="button"
            className="sidebar-ctls-btn sidebar-ctls-more-btn"
          >
            <ChevronDown size={16} strokeWidth={1.2} />
            More
          </button>
        </div>
      </div>
      <div className="sidebar-scroll">{/* E F */}</div>
      <div className="sidebar-foot">{/* G */}</div>
    </div>
  );
}
