import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Chat from "./components/Chat/Chat";

const MIN_W = 200;
const MAX_W = 420;

export default function App() {
  const [width, setWidth] = useState(276);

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
            // 捕获仍在手上 = 正在拖；松手后浏览器自动释放捕获
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              setWidth(Math.max(MIN_W, Math.min(MAX_W, e.clientX)));
            }
          }}
        />
      </aside>
      <main className="main">
        <Chat />
      </main>
    </div>
  );
}
