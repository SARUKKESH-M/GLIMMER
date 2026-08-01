# Core System & Domain Constants for GLIMMER

class UserRole:
    BUYER = "BUYER"
    ARTISAN = "ARTISAN"
    ADMIN = "ADMIN"

class CraftDiscipline:
    PAINTINGS = "paintings"
    SCULPTURE = "sculpture"
    TEXTILES = "textiles"
    JEWELLERY = "jewellery"
    WOODWORK = "woodwork"
    POTTERY = "pottery"

class OrderStatus:
    PENDING = "PENDING"
    ACCEPTED = "ACCEPTED"
    PREPARING = "PREPARING"
    SHIPPED = "SHIPPED"
    DELIVERED = "DELIVERED"
    CANCELLED = "CANCELLED"
