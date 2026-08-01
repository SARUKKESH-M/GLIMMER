from typing import Optional
from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.certificate import Certificate

class CertificateRepository(BaseRepository[Certificate]):
    def __init__(self, db: Session):
        super().__init__(Certificate, db)

    def get_by_product_id(self, product_id: int) -> Optional[Certificate]:
        return self.db.query(Certificate).filter(Certificate.product_id == product_id).first()

    def get_by_certificate_number(self, cert_number: str) -> Optional[Certificate]:
        return self.db.query(Certificate).filter(Certificate.certificate_number == cert_number).first()
