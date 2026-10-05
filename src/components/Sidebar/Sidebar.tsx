import "./Sidebar.css";

import { ArrowLeft, ArrowRight, Menu, PanelLeft } from "lucide-react";

import NavButton from "./NavButton/NavButton";
import ModeSelector from "./ModeSelector/ModeSelector";
import Tabs from "./Tabs/Tabs";
import Scopes from "./Scopes/Scopes";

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
        <Tabs />
      </div>
      <div className="sidebar-content">
        <Scopes />
      </div>
    </div>
  );
}
