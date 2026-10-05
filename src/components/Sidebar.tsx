import "./Sidebar.css";
import { ArrowLeft, ArrowRight, Menu, PanelLeft } from "lucide-react";
import IconButton from "./IconButton";

export default function Sidebar() {
  return (
    <div className="sidebar-pane">
      <div className="sidebar-top">
        <div className="nav-row">
          <IconButton icon={Menu} aria-label="菜单" />
          <IconButton icon={PanelLeft} aria-label="切换面板" />
          <IconButton icon={ArrowLeft} aria-label="后退" />
          <IconButton icon={ArrowRight} aria-label="前进" />
        </div>
      </div>
      <div className="sidebar-scroll">{/* E F */}</div>
      <div className="sidebar-foot">{/* G */}</div>
    </div>
  );
}
