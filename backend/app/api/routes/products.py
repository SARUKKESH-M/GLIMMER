from typing import Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.services.product_service import ProductService
from app.schemas.product import ProductResponse, CategoryResponse

router = APIRouter(prefix="/products", tags=["Masterwork Catalog"])

@router.get(
    "",
    status_code=status.HTTP_200_OK,
    summary="List & Filter Masterwork Products",
    description="Lists products with filtering by category, district, featured status, search keywords, sorting, and pagination.",
)
async def list_products(
    category_id: Optional[int] = Query(None, description="Filter by Category ID"),
    district: Optional[str] = Query(None, description="Filter by District"),
    featured: Optional[bool] = Query(None, description="Filter by Featured Status"),
    search: Optional[str] = Query(None, description="Search keyword in title or description"),
    sort_by: Optional[str] = Query("newest", description="Sort order: newest, price_asc, price_desc"),
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    product_service = ProductService(db)
    products = product_service.list_products(
        category_id=category_id,
        district=district,
        featured=featured,
        search=search,
        sort_by=sort_by,
        skip=skip,
        limit=limit,
    )
    return {
        "status": "success",
        "message": "Products retrieved successfully",
        "data": [ProductResponse.model_validate(p) for p in products],
    }

@router.get(
    "/categories/all",
    status_code=status.HTTP_200_OK,
    summary="List All Craft Categories",
    description="Retrieves all registered craft categories (Paintings, Bronze, Textiles, Jewellery, Woodwork, Pottery).",
)
async def list_categories(db: Session = Depends(get_db)):
    product_service = ProductService(db)
    categories = product_service.get_categories()
    return {
        "status": "success",
        "message": "Categories retrieved successfully",
        "data": [CategoryResponse.model_validate(c) for c in categories],
    }

@router.get(
    "/{product_id}",
    status_code=status.HTTP_200_OK,
    summary="Get Product Details",
    description="Retrieves full product specification, gallery images, and raw material list.",
)
async def get_product_details(product_id: int, db: Session = Depends(get_db)):
    product_service = ProductService(db)
    product = product_service.get_product_by_id(product_id)
    return {
        "status": "success",
        "message": "Product details retrieved successfully",
        "data": ProductResponse.model_validate(product),
    }
