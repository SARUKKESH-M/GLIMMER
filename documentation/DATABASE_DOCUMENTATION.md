# GLIMMER — Database Architecture & ORM Documentation

This document describes the relational database schema, entity relationships, constraints, indexes, and migration strategy for the GLIMMER platform.

---

## 🗄️ Database Overview

- **Engine**: SQLite 3 (Development) / PostgreSQL 15+ (Production)
- **ORM Framework**: SQLAlchemy 2.0 (Declarative Async ORM)
- **Migration Tool**: Alembic (Auto-generating migration scripts)
- **Naming Conventions**: Snake_case table and column names with strict foreign key constraints.

---

## 📐 Entity Relationship (ER) Summary

```
   [ User ] ───<1:N>─── [ Order ] ───<1:N>─── [ OrderItem ] ───<N:1>─── [ Product ]
      │                     │                                              │
   <1:1>                 <1:N>                                          <1:1>
      │                     │                                              │
   [ Cart ] ──<1:N>── [ CartItem ]                               [ StoryDocumentary ]
      │
   <1:N>
      │
[ Wishlist ]
```

---

## 📋 Table Definitions

### 1. `users`
Stores authenticated users (Patrons, Master Artisans, Administrators).

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | Integer | Primary Key, Auto Increment | Unique User ID |
| `email` | String(255) | Unique, Indexed, Not Null | Account email address |
| `password_hash` | String(255) | Not Null | Bcrypt hashed password |
| `full_name` | String(255) | Not Null | User's full name |
| `role` | Enum (`BUYER`, `ARTISAN`, `ADMIN`) | Default `BUYER` | Role permission level |
| `district` | String(100) | Nullable | Tamil Nadu district / origin |
| `phone` | String(20) | Nullable | Contact phone number |
| `is_verified` | Boolean | Default `True` | Account verification status |
| `created_at` | DateTime | Default UTC Now | Account creation timestamp |

---

### 2. `products`
Masterwork craft listings registered by artisans.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String(50) | Primary Key | Product ID slug / UUID |
| `artisan_id` | Integer | Foreign Key (`users.id`) | Foreign key to artisan user |
| `title` | String(255) | Indexed, Not Null | Title of masterwork |
| `discipline` | String(100) | Not Null | Craft category (paintings, bronzes, silks) |
| `district` | String(100) | Not Null | Geographical origin district |
| `gi_certificate_no` | String(100) | Unique, Not Null | Official GI Tag registration code |
| `price` | Float | Not Null | Patronage price in INR ₹ |
| `stock` | Integer | Default 1, Not Null | Available physical inventory |
| `dimensions` | String(100) | Nullable | Physical dimensions |
| `craft_time` | String(100) | Nullable | Days of handcrafting required |
| `materials` | Text | Nullable | Materials and ingredients |

---

### 3. `orders` & `order_items`
Direct patronage orders placed by patrons.

- `orders`: Tracks `order_number` (`GLM-2026-xxx`), `user_id`, `status` (`PENDING`, `ACCEPTED`, `PREPARING`, `SHIPPED`, `DELIVERED`, `CANCELLED`), `shipping_address`, `total_amount`.
- `order_items`: Maps individual products, quantity, unit price, and artisan ID for revenue splitting.

---

### 4. `carts` & `cart_items`
Persistent buyer shopping carts with stock validation.

---

### 5. `wishlists`
Saved patron collections.

---

### 6. `notifications`
Automated event notifications for order lifecycle and status changes.

---

## 🔄 Migration Strategy (Alembic)

To apply or create database schema migrations:

```bash
# Generate automatic migration script after modifying models
alembic revision --autogenerate -m "Add new field to products"

# Apply pending migrations to database
alembic upgrade head
```
