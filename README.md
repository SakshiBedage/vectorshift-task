# Pipeline Builder (React Flow + FastAPI)

A visual workflow builder where users can create pipelines using nodes and edges.

## Features
- Drag-and-drop node system
- Dynamic node configuration
- DAG validation (cycle detection)
- Zustand state management

## Tech Stack
- React
- React Flow
- Zustand
- FastAPI

## How to Run

### Frontend
cd frontend
npm install
npm start

### Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
