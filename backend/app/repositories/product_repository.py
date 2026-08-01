from typing import Optional, List
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.repositories.base import BaseRepository
from app.models.product import Product, Category, Material

class ProductRepository(BaseRepository[Product]):
    def __init__(self, db: Session):
        super().__init__(Product, db)

    def filter_products(
        self,
        category_id: Optional[int] = None,
        district: Optional[str] = None,
        featured: Optional[bool] = None,
        search: Optional[str] = None,
        sort_by: Optional[str] = "newest",
        skip: int = 0,
        limit: int = 100,
    ) -> List[Product]:
        query = self.db.query(Product).filter(Product.status == "ACTIVE")

        if category_id:
            query = query.filter(Product.category_id == category_id)
        if district:
            query = query.filter(Product.district == district)
        if featured is not None:
            query = query.filter(Product.featured == featured)
        if search:
            search_pattern = f"%{search}%"
            query = query.filter(
                or_(
                    Product.title.ilike(search_pattern),
                    Product.short_description.ilike(search_pattern),
                    Product.district.ilike(search_pattern),
                )
            )

        if sort_by == "price_asc":
            query = query.order_by(Product.price.asc())
        elif sort_by == "price_desc":
            query = query.order_by(Product.price.desc())
        else:
            query = query.order_by(Product.created_at.desc())

        return query.offset(skip).limit(limit).all()

    def get_by_slug(self, slug: str) -> Optional[Product]:
        return self.db.query(Product).filter(Product.slug == slug).first()

    def get_all_categories(self) -> List[Category]:
        return self.db.query(Category).all()
