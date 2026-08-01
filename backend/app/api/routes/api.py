from fastapi import APIRouter
from app.api.routes import (
    auth,
    users,
    products,
    stories,
    timeline,
    orders,
    cart,
    wishlist,
    notifications,
    artisans,
    dashboard,
    analytics,
    certificates,
)

api_router = APIRouter()

api_router.include_router(auth.router)
api_router.include_router(users.router)
api_router.include_router(products.router)
api_router.include_router(stories.router)
api_router.include_router(timeline.router)
api_router.include_router(orders.router)
api_router.include_router(cart.router)
api_router.include_router(wishlist.router)
api_router.include_router(notifications.router)
api_router.include_router(artisans.router)
api_router.include_router(dashboard.router)
api_router.include_router(analytics.router)
api_router.include_router(certificates.router)

