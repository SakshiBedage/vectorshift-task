// toolbar.js
import { DraggableNode } from "./draggableNode";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

const NODE_CATALOG = [
  { type: "customInput", label: "Input", icon: "📥", color: "#3b82f6" },
  { type: "llm", label: "LLM", icon: "🤖", color: "#8b5cf6" },
  { type: "customOutput", label: "Output", icon: "📤", color: "#10b981" },
  { type: "text", label: "Text", icon: "📝", color: "#f59e0b" },
];

const BANNER = {
  loading: { bg: "rgba(99,102,241,0.12)", border: "#6366f1", color: "#a5b4fc" },
  success: { bg: "rgba(16,185,129,0.12)", border: "#10b981", color: "#6ee7b7" },
  error: { bg: "rgba(239,68,68,0.12)", border: "#ef4444", color: "#fca5a5" },
};

const ResultBanner = ({ result, onClose }) => {
  if (!result) return null;
  const s = BANNER[result.status] || BANNER.loading;
  return (
    <div
      style={{
        marginTop: "10px",
        padding: "9px 14px",
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontSize: "13px",
        color: s.color,
        gap: "16px",
      }}
    >
      {result.status === "loading" && <span>⏳ Analyzing pipeline…</span>}

      {result.status === "success" && (
        <span style={{ display: "flex", gap: "24px", fontFamily: "monospace" }}>
          <span>
            📦 <strong>Nodes:</strong> {result.num_nodes}
          </span>
          <span>
            🔗 <strong>Edges:</strong> {result.num_edges}
          </span>
          <span>
            {result.is_dag ? "✅" : "❌"} <strong>Is DAG:</strong>{" "}
            {result.is_dag ? "Yes" : "No"}
          </span>
        </span>
      )}

      {result.status === "error" && <span>⚠️ {result.message}</span>}

      <button
        onClick={onClose}
        title="Dismiss"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: s.color,
          fontSize: "15px",
          opacity: 0.7,
          lineHeight: 1,
          padding: 0,
        }}
      >
        ✕
      </button>
    </div>
  );
};

export const PipelineToolbar = () => {
  const { pipelineResult, setPipelineResult } = useStore(
    (s) => ({
      pipelineResult: s.pipelineResult,
      setPipelineResult: s.setPipelineResult,
    }),
    shallow,
  );

  return (
    <div
      style={{
        padding: "12px 16px",
        background: "#0f172a",
        borderBottom: "1px solid #1e293b",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      {/* Logo + nodes row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontSize: "15px",
            fontWeight: "800",
            color: "#6366f1",
            letterSpacing: "-0.02em",
            marginRight: "8px",
            whiteSpace: "nowrap",
          }}
        >
          ⚡ VectorShift
        </span>
        {NODE_CATALOG.map((n) => (
          <DraggableNode
            key={n.type}
            type={n.type}
            label={n.label}
            icon={n.icon}
            color={n.color}
          />
        ))}
      </div>

      {/* Result banner */}
      <ResultBanner
        result={pipelineResult}
        onClose={() => setPipelineResult(null)}
      />
    </div>
  );
};
