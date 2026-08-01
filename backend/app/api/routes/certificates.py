from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.services.certificate_service import CertificateService
from app.schemas.certificate import CertificateResponse

router = APIRouter(prefix="/certificates", tags=["GI Provenance Certificates"])

@router.get(
    "/product/{product_id}",
    status_code=status.HTTP_200_OK,
    summary="Get GI Provenance Certificate by Product ID",
    description="Retrieves the GI certificate details, GI registration number, and QR code URL for a specific product.",
)
async def get_certificate_by_product_id(product_id: int, db: Session = Depends(get_db)):
    cert_service = CertificateService(db)
    certificate = cert_service.get_certificate_by_product_id(product_id)
    return {
        "status": "success",
        "message": "Certificate details retrieved successfully",
        "data": CertificateResponse.model_validate(certificate),
    }

@router.get(
    "/number/{certificate_number}",
    status_code=status.HTTP_200_OK,
    summary="Lookup Certificate by Certificate Number",
    description="Validates and retrieves provenance information using a physical certificate serial number.",
)
async def get_certificate_by_number(certificate_number: str, db: Session = Depends(get_db)):
    cert_service = CertificateService(db)
    certificate = cert_service.get_certificate_by_number(certificate_number)
    return {
        "status": "success",
        "message": "Certificate lookup successful",
        "data": CertificateResponse.model_validate(certificate),
    }
