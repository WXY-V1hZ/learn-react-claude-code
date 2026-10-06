import { Plus, Clock, Briefcase, ChevronDown } from "lucide-react";

import "./Tabs.css";

export type Tab = "New" | "Routines" | "Customize";

type Props = {
  tab: Tab | null;
  onSelect: (tab: Tab) => void;
};

export function NewTab({ tab, onSelect }: Props) {
  return (
    <button
      type="button"
      className="tab"
      aria-pressed={tab === "New"}
      onClick={() => onSelect("New")}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 20,
          height: 20,
          margin: "0 -2px",
          borderRadius: "50%",
          backgroundColor: "var(--surface-primary)",
        }}
      >
        <Plus size={15} strokeWidth={1.2} />
      </span>
      New
    </button>
  );
}

export default function Tabs({ tab, onSelect }: Props) {
  return (
    <div className="tabs">
      <button
        type="button"
        className="tab"
        aria-pressed={tab === "Routines"}
        onClick={() => onSelect("Routines")}
      >
        <Clock size={16} strokeWidth={1.2} />
        Routines
      </button>
      <button
        type="button"
        className="tab"
        aria-pressed={tab === "Customize"}
        onClick={() => onSelect("Customize")}
      >
        <Briefcase size={16} strokeWidth={1.2} />
        Customize
      </button>
      <button
        type="button"
        className="tab"
        style={{ color: "var(--text-tertiary)" }}
      >
        <ChevronDown size={16} strokeWidth={1.2} />
        More
      </button>
    </div>
  );
}
