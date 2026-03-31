// submit.js
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

const selector = (s) => ({
  nodes: s.nodes,
  edges: s.edges,
  setPipelineResult: s.setPipelineResult,
});

export const SubmitButton = () => {
  const { nodes, edges, setPipelineResult } = useStore(selector, shallow);

  const handleSubmit = async () => {
    setPipelineResult({ status: "loading" });
    console.log("node is : ", nodes, " edges are: ", edges);
    try {
      const res = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      const data = await res.json();
      console.log("data is: ", data);
      setPipelineResult({ status: "success", ...data });
    } catch (err) {
      setPipelineResult({ status: "error", message: err.message });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "12px 16px",
        background: "#0f172a",
        borderTop: "1px solid #1e293b",
      }}
    >
      <button
        onClick={handleSubmit}
        style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          padding: "10px 36px",
          fontSize: "14px",
          fontWeight: "700",
          cursor: "pointer",
          letterSpacing: "0.03em",
          boxShadow: "0 4px 14px rgba(99,102,241,0.4)",
          transition: "opacity 0.15s, transform 0.1s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = "0.88";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = "1";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};
