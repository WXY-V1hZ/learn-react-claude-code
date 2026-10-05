import { Plus, Clock, Briefcase, ChevronDown } from "lucide-react";
import { useState } from "react";

import "./Tabs.css";

type Tab = "New" | "Routines" | "Customize";
export default function Tabs() {
  const [tab, setTab] = useState<Tab | null>(null);
  return (
    <div className="tabs">
      <button
        type="button"
        className="tab"
        aria-pressed={tab === "New"}
        onClick={() => setTab("New")}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: "var(--surface-active)",
          }}
        >
          <Plus size={15} strokeWidth={1.2} />
        </span>
        New
      </button>
      <button
        type="button"
        className="tab"
        aria-pressed={tab === "Routines"}
        onClick={() => setTab("Routines")}
      >
        <Clock size={16} strokeWidth={1.2} />
        Routines
      </button>
      <button
        type="button"
        className="tab"
        aria-pressed={tab === "Customize"}
        onClick={() => setTab("Customize")}
      >
        <Briefcase size={16} strokeWidth={1.2} />
        Customize
      </button>
      <button
        type="button"
        className="tab"
        style={{ color: "var(--text-muted)" }}
      >
        <ChevronDown size={16} strokeWidth={1.2} />
        More
      </button>
    </div>
  );
}
