from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..db import get_db
from ..models import Note
from ..schemas import NoteIn, NoteOut

router = APIRouter(prefix="/notes", tags=["notes"])

@router.get("", response_model=list[NoteOut])
def list_notes(db: Session = Depends(get_db)):
    return db.query(Note).order_by(Note.created_at.desc()).all()

@router.post("", response_model=NoteOut)
def create_note(payload: NoteIn, db: Session = Depends(get_db)):
    n = Note(title=payload.title, body=payload.body)
    db.add(n); db.commit(); db.refresh(n); return n