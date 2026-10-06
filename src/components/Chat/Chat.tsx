import { Asterisk } from "lucide-react";
import "./Chat.css";
import Composer from "./Composer/Composer.tsx";
import { memo } from "react";

export default memo(Chat);

function Chat() {
  return (
    <div className="chat">
      <header className="chat-header">
        <h1 className="greeting">
          <Asterisk className="greeting-icon" size={32} strokeWidth={2} />
          What's up next, v1hz?
        </h1>
      </header>
      <div className="chat-content" />
      <footer className="chat-footer">
        <Composer />
      </footer>
    </div>
  );
}
