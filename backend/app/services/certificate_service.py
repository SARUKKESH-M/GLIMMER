from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.repositories.certificate_repository import CertificateRepository
from app.models.certificate import Certificate

class CertificateService:
    def __init__(self, db: Session):
        self.cert_repo = CertificateRepository(db)

    def get_certificate_by_product_id(self, product_id: int) -> Certificate:
        cert = self.cert_repo.get_by_product_id(product_id)
        if not cert:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="GI Provenance Certificate for this product not found.",
            )
        return cert

    def get_certificate_by_number(self, cert_number: str) -> Certificate:
        cert = self.cert_repo.get_by_certificate_number(cert_number)
        if not cert:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Certificate number invalid or not found.",
            )
        return cert
