import { Asterisk, ChevronDown } from "lucide-react";
import "./Account.css";

export default function Account() {
  return (
    <button type="button" className="account">
      <Asterisk className="account-icon" size={24} strokeWidth={2} />
      <span className="account-name">User</span>
      <span className="account-sep">·</span>
      <span className="account-env">Gateway</span>
      <ChevronDown className="account-chevron" size={16} strokeWidth={2} />
    </button>
  );
}
