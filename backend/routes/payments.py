from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..db import get_db
from ..models import Payment
from ..schemas import PaymentIn, PaymentOut

router = APIRouter(prefix="/payments", tags=["payments"])

@router.get("", response_model=list[PaymentOut])
def list_payments(db: Session = Depends(get_db)):
    return db.query(Payment).order_by(Payment.created_at.desc()).all()

@router.post("", response_model=PaymentOut)
def create_payment(payload: PaymentIn, db: Session = Depends(get_db)):
    p = Payment(recipient=payload.recipient, amount=payload.amount, currency=payload.currency)
    db.add(p); db.commit(); db.refresh(p); return p