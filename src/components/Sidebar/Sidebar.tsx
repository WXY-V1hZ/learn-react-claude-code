import "./Sidebar.css";

import {
  ArrowLeft,
  ArrowRight,
  Menu,
  PanelLeft,
  Plus,
  Clock,
  Briefcase,
  ChevronDown,
} from "lucide-react";

import NavButton from "./NavButton/NavButton";
import ModeSelector from "./ModeSelector/ModeSelector";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <div className="nav-row">
          <NavButton icon={Menu} aria-label="菜单" />
          <NavButton icon={PanelLeft} aria-label="切换面板" />
          <NavButton icon={ArrowLeft} aria-label="后退" />
          <NavButton icon={ArrowRight} aria-label="前进" />
        </div>
        <ModeSelector />
        <div className="ctls">
          <button type="button" className="ctls-btn">
            <span className="ctls-btn-new-icon">
              <Plus size={15} strokeWidth={1.2} />
            </span>
            New
          </button>
          <button type="button" className="ctls-btn">
            <Clock size={16} strokeWidth={1.2} />
            Routines
          </button>
          <button type="button" className="ctls-btn">
            <Briefcase size={16} strokeWidth={1.2} />
            Customize
          </button>
          <button type="button" className="ctls-btn ctls-btn-more">
            <ChevronDown size={16} strokeWidth={1.2} />
            More
          </button>
        </div>
      </div>
      <div className="sidebar-content">{/* E F */}</div>
      <div className="sidebar-foot">{/* G */}</div>
    </div>
  );
}
