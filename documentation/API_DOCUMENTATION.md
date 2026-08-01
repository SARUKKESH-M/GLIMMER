# GLIMMER — Complete REST API Documentation

This document specifies all RESTful API endpoints implemented in the GLIMMER FastAPI backend architecture.

---

## 🔐 Base URL & Headers

- **Base URL**: `http://localhost:8000/api/v1` (Development)
- **Content-Type**: `application/json`
- **Authentication**: Bearer Token in Request Header:
  ```http
  Authorization: Bearer <your_jwt_access_token>
  ```

---

## 1. Authentication Endpoints (`/auth`)

### 1.1 Register User
- **Endpoint**: `/auth/register`
- **Method**: `POST`
- **Description**: Registers a new user with role `BUYER` or `ARTISAN`.
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "email": "patron@example.com",
    "password": "SecurePassword123!",
    "full_name": "Siddharth Raman",
    "role": "BUYER",
    "district": "Chennai",
    "phone": "+919876543210"
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "status": "success",
    "data": {
      "user": {
        "id": 1,
        "email": "patron@example.com",
        "full_name": "Siddharth Raman",
        "role": "BUYER",
        "district": "Chennai",
        "is_verified": true
      },
      "access_token": "eyJhbGciOiJIUzI1Ni...",
      "token_type": "bearer"
    }
  }
  ```
- **Error Response (400 Bad Request)**: Email already registered.

---

### 1.2 Login User
- **Endpoint**: `/auth/login`
- **Method**: `POST`
- **Description**: Authenticates user credentials and returns JWT access token.
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "email": "patron@example.com",
    "password": "SecurePassword123!"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "user": {
        "id": 1,
        "email": "patron@example.com",
        "full_name": "Siddharth Raman",
        "role": "BUYER"
      },
      "access_token": "eyJhbGciOiJIUzI1Ni...",
      "token_type": "bearer"
    }
  }
  ```
- **Error Response (401 Unauthorized)**: Invalid email or password.

---

## 2. Cart Endpoints (`/cart`)

### 2.1 Get Active Patron Cart
- **Endpoint**: `/cart/`
- **Method**: `GET`
- **Description**: Retrieves current authenticated patron's shopping cart with item preloading.
- **Auth Required**: Yes (`BUYER`)
- **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "id": 4,
      "user_id": 1,
      "total_amount": 48000.0,
      "items": [
        {
          "id": 12,
          "product_id": "1",
          "quantity": 1,
          "price_at_addition": 48000.0,
          "product": {
            "title": "Thanjavur Royal Saraswati 22k Gold Foil Painting",
            "price": 48000.0,
            "district": "Thanjavur"
          }
        }
      ]
    }
  }
  ```

---

### 2.2 Add Item to Cart
- **Endpoint**: `/cart/items`
- **Method**: `POST`
- **Description**: Adds product to cart or increments quantity if existing. Validates stock limit.
- **Auth Required**: Yes (`BUYER`)
- **Request Body**:
  ```json
  {
    "product_id": "1",
    "quantity": 1
  }
  ```
- **Success Response (200 OK)**: Item added to cart successfully.
- **Error Response (400 Bad Request)**: Requested quantity exceeds available stock.

---

## 3. Orders Endpoints (`/orders`)

### 3.1 Place Direct Order
- **Endpoint**: `/orders/`
- **Method**: `POST`
- **Description**: Places a direct order from cart items, deducts stock, and emits notifications to artisan.
- **Auth Required**: Yes (`BUYER`)
- **Request Body**:
  ```json
  {
    "shipping_address": "42 Heritage Avenue, Mylapore, Chennai, TN",
    "include_heritage_packaging": true
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "status": "success",
    "data": {
      "id": 101,
      "order_number": "GLM-2026-101",
      "user_id": 1,
      "status": "PENDING",
      "total_amount": 48350.0,
      "created_at": "2026-08-01T12:00:00Z"
    }
  }
  ```

---

### 3.2 Update Order Status (Artisan Lifecycle)
- **Endpoint**: `/orders/{order_id}/status`
- **Method**: `PUT`
- **Description**: Updates order status (`PENDING` → `ACCEPTED` → `PREPARING` → `SHIPPED` → `DELIVERED`).
- **Auth Required**: Yes (`ARTISAN`)
- **Request Body**:
  ```json
  {
    "status": "ACCEPTED"
  }
  ```
- **Success Response (200 OK)**: Status updated and buyer notified automatically.

---

## 4. Notifications Endpoints (`/notifications`)

### 4.1 Get User Notifications
- **Endpoint**: `/notifications/`
- **Method**: `GET`
- **Description**: Fetches list of notifications for authenticated user sorted by newest first.
- **Auth Required**: Yes

### 4.2 Mark Notification as Read
- **Endpoint**: `/notifications/{id}/read`
- **Method**: `PUT`
- **Description**: Marks single notification as read.
- **Auth Required**: Yes
