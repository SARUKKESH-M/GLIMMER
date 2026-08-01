from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class CertificateResponse(BaseModel):
    id: int
    product_id: int
    certificate_number: str
    gi_number: str
    qr_code_url: Optional[str] = None
    signature_url: Optional[str] = None
    issue_date: datetime

    class Config:
        from_attributes = True
