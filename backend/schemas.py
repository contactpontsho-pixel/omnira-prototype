from pydantic import BaseModel, Field
from datetime import datetime

class TaskIn(BaseModel): title: str = Field(min_length=1, max_length=500)
class TaskOut(BaseModel):
    id: str; title: str; done: bool; created_at: datetime
    class Config: from_attributes = True

class NoteIn(BaseModel): title: str = ""; body: str
class NoteOut(BaseModel):
    id: str; title: str; body: str; created_at: datetime
    class Config: from_attributes = True

class PaymentIn(BaseModel):
    recipient: str; amount: float = Field(gt=0); currency: str = "ZAR"
class PaymentOut(BaseModel):
    id: str; recipient: str; amount: float; currency: str; status: str; created_at: datetime
    class Config: from_attributes = True

class ChatIn(BaseModel): message: str = Field(min_length=1, max_length=4000)
class ChatOut(BaseModel): reply: str; provider: str