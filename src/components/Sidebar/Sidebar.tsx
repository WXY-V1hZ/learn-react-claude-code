import "./Sidebar.css";

import { ArrowLeft, ArrowRight, Menu, PanelLeft } from "lucide-react";

import NavButton from "./NavButton/NavButton";
import ModeSelector from "./ModeSelector/ModeSelector";
import Tabs, { NewTab, type Tab } from "./Tabs/Tabs";
import { memo, useState } from "react";
import Scopes from "./Scopes/Scopes";
import Account from "./Account/Account";

type Selection =
  | { kind: "tab"; id: Tab }
  | { kind: "session"; scope: string; title: string };

export default memo(Sidebar);

function Sidebar() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const tab = selection?.kind === "tab" ? selection.id : null;
  const session = selection?.kind === "session" ? selection : null;
  const selectTab = (id: Tab) => setSelection({ kind: "tab", id });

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
        <NewTab tab={tab} onSelect={selectTab} />
      </div>
      <div className="sidebar-content scroll-area">
        <Tabs tab={tab} onSelect={selectTab} />
        <Scopes
          selected={session}
          onSelect={(scope, title) =>
            setSelection({ kind: "session", scope, title })
          }
        />
      </div>
      <div className="sidebar-footer">
        <Account />
      </div>
    </div>
  );
}
