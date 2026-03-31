from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel
from typing import List, Dict

app = FastAPI(title="VectorShift Pipeline API")

# CORS (for React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------
# ✅ Models (Data Contract)
# -----------------------

class Node(BaseModel):
    id: str

class Edge(BaseModel):
    source: str
    target: str

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


# -----------------------
# ✅ DAG Check Logic
# -----------------------

def check_is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    node_ids = {n.id for n in nodes}

    # adjacency list
    adj: Dict[str, List[str]] = {nid: [] for nid in node_ids}

    for edge in edges:
        if edge.source in adj and edge.target in adj:
            adj[edge.source].append(edge.target)

    # 0 = unvisited, 1 = visiting, 2 = visited
    color = {nid: 0 for nid in node_ids}

    def has_cycle(start: str) -> bool:
        stack = [(start, iter(adj[start]))]
        color[start] = 1

        while stack:
            node, children = stack[-1]

            try:
                child = next(children)

                if color[child] == 1:
                    return True  # cycle detected

                if color[child] == 0:
                    color[child] = 1
                    stack.append((child, iter(adj[child])))

            except StopIteration:
                color[node] = 2
                stack.pop()

        return False

    for node in node_ids:
        if color[node] == 0:
            if has_cycle(node):
                return False

    return True


# -----------------------
# ✅ Routes
# -----------------------

@app.get("/")
def read_root():
    return {"message": "API is running"}


@app.post("/pipelines/parse")
def parse_pipeline(payload: Pipeline):
    return {
        "num_nodes": len(payload.nodes),
        "num_edges": len(payload.edges),
        "is_dag": check_is_dag(payload.nodes, payload.edges),
    }
