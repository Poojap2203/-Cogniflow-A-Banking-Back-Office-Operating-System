from pydantic import BaseModel
from datetime import datetime


class DocumentResponse(BaseModel):
    id: int
    file_name: str
    customer_name: str | None
    document_date: str | None
    amount: str | None
    id_number: str | None
    confidence: float
    created_at: datetime

    class Config:
        orm_mode = True
