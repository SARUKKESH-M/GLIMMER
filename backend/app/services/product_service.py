from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.repositories.product_repository import ProductRepository
from app.models.product import Product, Category

class ProductService:
    def __init__(self, db: Session):
        self.product_repo = ProductRepository(db)

    def list_products(
        self,
        category_id: Optional[int] = None,
        district: Optional[str] = None,
        featured: Optional[bool] = None,
        search: Optional[str] = None,
        sort_by: Optional[str] = "newest",
        skip: int = 0,
        limit: int = 100,
    ) -> List[Product]:
        return self.product_repo.filter_products(
            category_id=category_id,
            district=district,
            featured=featured,
            search=search,
            sort_by=sort_by,
            skip=skip,
            limit=limit,
        )

    def get_product_by_id(self, product_id: int) -> Product:
        product = self.product_repo.get_by_id(product_id)
        if not product:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Masterwork product not found.")
        return product

    def get_categories(self) -> List[Category]:
        return self.product_repo.get_all_categories()
