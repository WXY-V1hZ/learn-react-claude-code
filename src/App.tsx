import { useRef, useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Chat from "./components/Chat/Chat";

const MIN_W = 200;
const MAX_W = 420;

export default function App() {
  const [width, setWidth] = useState(276);

  const lastRun = useRef(0);
  const pendingX = useRef(0);
  const rafId = useRef(0);

  return (
    // 列宽来自 state，所以写在内联样式里覆盖 CSS
    <div className="app" style={{ gridTemplateColumns: `${width}px 1fr` }}>
      <aside className="resizable-sidebar">
        <Sidebar />
        <div
          className="resizer"
          // 捕获鼠标
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;

            pendingX.current = Math.max(MIN_W, Math.min(MAX_W, e.clientX));

            const now = performance.now();
            if (now - lastRun.current < 16.66) return; // 不到 30Hz，直接丢

            lastRun.current = now;
            cancelAnimationFrame(rafId.current);
            rafId.current = requestAnimationFrame(() =>
              setWidth(pendingX.current),
            );
          }}
        />
      </aside>
      <main className="main">
        <Chat />
      </main>
    </div>
  );
}
