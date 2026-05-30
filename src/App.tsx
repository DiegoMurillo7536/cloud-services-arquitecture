import { ReactFlowProvider } from "@xyflow/react";
import { Sidebar } from "./components/Sidebar";
import { Canvas } from "./components/Canvas";
import { Toolbar } from "./components/Toolbar";

export function App() {
  return (
    <ReactFlowProvider>
      <div className="flex h-full w-full bg-slate-100">
        <Sidebar />
        <main className="relative flex-1">
          <Toolbar />
          <Canvas />
        </main>
      </div>
    </ReactFlowProvider>
  );
}
