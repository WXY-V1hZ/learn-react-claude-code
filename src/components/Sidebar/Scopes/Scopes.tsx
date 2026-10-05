import { Plus } from "lucide-react";
import "./Scopes.css";

const SCOPES = [
  "VIS",
  "my-react-app",
  "claude-test",
  "origincloud-user-backend",
  "ADHA-helper",
  "AutoVideo",
  "lada",
  "resume",
  "Typedown",
];

export default function Scopes() {
  return (
    <div className="scopes">
      {SCOPES.map((name) => (
        <div key={name} className="scope">
          <button type="button" className="scope-btn">
            {name}
          </button>
          <button
            type="button"
            className="scope-action"
            aria-label={`在 ${name} 中新建会话`}
          >
            <Plus size={16} strokeWidth={1.5} />
          </button>
        </div>
      ))}
    </div>
  );
}
