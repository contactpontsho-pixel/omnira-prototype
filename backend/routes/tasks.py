from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db import get_db
from ..models import Task
from ..schemas import TaskIn, TaskOut

router = APIRouter(prefix="/tasks", tags=["tasks"])

@router.get("", response_model=list[TaskOut])
def list_tasks(db: Session = Depends(get_db)):
    return db.query(Task).order_by(Task.created_at.desc()).all()

@router.post("", response_model=TaskOut)
def create_task(payload: TaskIn, db: Session = Depends(get_db)):
    t = Task(title=payload.title)
    db.add(t); db.commit(); db.refresh(t); return t

@router.post("/{task_id}/toggle", response_model=TaskOut)
def toggle_task(task_id: str, db: Session = Depends(get_db)):
    t = db.get(Task, task_id)
    if not t: raise HTTPException(404)
    t.done = not t.done; db.commit(); db.refresh(t); return t

@router.delete("/{task_id}")
def delete_task(task_id: str, db: Session = Depends(get_db)):
    t = db.get(Task, task_id)
    if not t: raise HTTPException(404)
    db.delete(t); db.commit(); return {"ok": True}