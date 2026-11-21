from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path
from .db import engine, Base
from .models import Task, Note, Payment
from .routes import tasks, notes, ai, payments

Base.metadata.create_all(bind=engine)

app = FastAPI(title="OMNIRA Prototype API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_methods=["*"], allow_headers=["*"],
)

app.include_router(tasks.router)
app.include_router(notes.router)
app.include_router(ai.router)
app.include_router(payments.router)

# Serve frontend (optional, for single-server dev)
frontend_dir = Path(__file__).parent.parent / "frontend"
if frontend_dir.exists():
    app.mount("/", StaticFiles(directory=frontend_dir, html=True), name="frontend")

@app.get("/health")
def health(): return {"status": "ok"}