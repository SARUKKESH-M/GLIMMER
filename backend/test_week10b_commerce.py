import os
import sys
import time
import threading
import json
import urllib.request
import urllib.parse
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import uvicorn
from app.main import app
from app.database.session import SessionLocal, engine
from app.database.base import Base
from app.models.user import User, ArtisanProfile
from app.models.product import Product, Category
from app.core.security import get_password_hash

PORT = 8009
BASE_URL = f"http://127.0.0.1:{PORT}"

def run_server():
    config = uvicorn.Config(app=app, host="127.0.0.1", port=PORT, log_level="warning")
    server = uvicorn.Server(config)
    server.run()

class TestWeek10BCommerce(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        Base.metadata.create_all(bind=engine)
        db = SessionLocal()

        buyer = db.query(User).filter(User.email == "buyer_test@glimmer.com").first()
        if not buyer:
            buyer = User(
                full_name="Test Buyer",
                email="buyer_test@glimmer.com",
                password_hash=get_password_hash("TestPassword123!"),
                role="BUYER",
                district="Chennai",
                is_verified=True,
            )
            db.add(buyer)
            db.commit()

        artisan_user = db.query(User).filter(User.email == "artisan_test@glimmer.com").first()
        if not artisan_user:
            artisan_user = User(
                full_name="Master Test Artisan",
                email="artisan_test@glimmer.com",
                password_hash=get_password_hash("TestPassword123!"),
                role="ARTISAN",
                district="Thanjavur",
                is_verified=True,
            )
            db.add(artisan_user)
            db.commit()
            db.refresh(artisan_user)

        artisan_profile = db.query(ArtisanProfile).filter(ArtisanProfile.user_id == artisan_user.id).first()
        if not artisan_profile:
            artisan_profile = ArtisanProfile(
                user_id=artisan_user.id,
                workshop_name="Test Thanjavur Workshop",
                verified=True,
            )
            db.add(artisan_profile)
            db.commit()
            db.refresh(artisan_profile)

        category = db.query(Category).first()
        if not category:
            category = Category(
                name="Paintings",
                slug="paintings",
                description="Traditional paintings",
            )
            db.add(category)
            db.commit()
            db.refresh(category)

        product = db.query(Product).filter(Product.slug == "test-thanjavur-painting").first()
        if not product:
            product = Product(
                artisan_profile_id=artisan_profile.id,
                category_id=category.id,
                title="Test Thanjavur Saraswati Painting",
                slug="test-thanjavur-painting",
                short_description="Exquisite gold foil painting",
                price=45000.0,
                district="Thanjavur",
                crafting_time="15 days",
                stock=100,
                status="ACTIVE",
            )
            db.add(product)
        else:
            product.stock = 100
        db.commit()

        db.close()

        # Start server in thread
        cls.server_thread = threading.Thread(target=run_server, daemon=True)
        cls.server_thread.start()
        time.sleep(1.5)

    def request(self, method, path, data=None, headers=None, form_data=False):
        url = f"{BASE_URL}{path}"
        req_headers = {}
        if headers:
            req_headers.update(headers)

        body_bytes = None
        if data is not None:
            if form_data:
                body_bytes = urllib.parse.urlencode(data).encode("utf-8")
                req_headers["Content-Type"] = "application/x-www-form-urlencoded"
            else:
                body_bytes = json.dumps(data).encode("utf-8")
                req_headers["Content-Type"] = "application/json"

        req = urllib.request.Request(url, data=body_bytes, headers=req_headers, method=method)
        try:
            with urllib.request.urlopen(req) as resp:
                status_code = resp.status
                res_body = resp.read().decode("utf-8")
                return status_code, json.loads(res_body) if res_body else {}
        except urllib.error.HTTPError as e:
            status_code = e.code
            res_body = e.read().decode("utf-8")
            return status_code, json.loads(res_body) if res_body else {}

    def get_tokens(self):
        status_code, buyer_res = self.request(
            "POST",
            "/api/v1/auth/login",
            data={"username": "buyer_test@glimmer.com", "password": "TestPassword123!"},
            form_data=True,
        )
        self.assertEqual(status_code, 200, str(buyer_res))
        buyer_token = buyer_res["data"]["access_token"]

        status_code, artisan_res = self.request(
            "POST",
            "/api/v1/auth/login",
            data={"username": "artisan_test@glimmer.com", "password": "TestPassword123!"},
            form_data=True,
        )
        self.assertEqual(status_code, 200, str(artisan_res))
        artisan_token = artisan_res["data"]["access_token"]

        return buyer_token, artisan_token

    def test_01_auth_login(self):
        buyer_token, artisan_token = self.get_tokens()
        self.assertIsNotNone(buyer_token)
        self.assertIsNotNone(artisan_token)

    def test_02_cart_operations(self):
        buyer_token, _ = self.get_tokens()
        headers = {"Authorization": f"Bearer {buyer_token}"}

        db = SessionLocal()
        product = db.query(Product).filter(Product.slug == "test-thanjavur-painting").first()
        db.close()
        self.assertIsNotNone(product)

        # Clear cart
        self.request("DELETE", "/api/v1/cart", headers=headers)

        # View Cart
        status_code, res = self.request("GET", "/api/v1/cart", headers=headers)
        self.assertEqual(status_code, 200)
        self.assertEqual(res["status"], "success")
        self.assertEqual(len(res["data"]["items"]), 0)

        # Add item
        status_code, res = self.request("POST", "/api/v1/cart/items", data={"product_id": product.id, "quantity": 2}, headers=headers)
        self.assertEqual(status_code, 201)
        self.assertEqual(res["status"], "success")
        self.assertEqual(len(res["data"]["items"]), 1)
        self.assertEqual(res["data"]["items"][0]["quantity"], 2)

        # Add duplicate (increment)
        status_code, res = self.request("POST", "/api/v1/cart/items", data={"product_id": product.id, "quantity": 1}, headers=headers)
        self.assertEqual(status_code, 201)
        self.assertEqual(res["data"]["items"][0]["quantity"], 3)

        cart_item_id = res["data"]["items"][0]["id"]

        # Update quantity
        status_code, res = self.request("PUT", f"/api/v1/cart/items/{cart_item_id}", data={"quantity": 4}, headers=headers)
        self.assertEqual(status_code, 200)
        self.assertEqual(res["data"]["items"][0]["quantity"], 4)

        # Remove item
        status_code, res = self.request("DELETE", f"/api/v1/cart/items/{cart_item_id}", headers=headers)
        self.assertEqual(status_code, 200)
        self.assertEqual(len(res["data"]["items"]), 0)

    def test_03_wishlist_operations(self):
        buyer_token, _ = self.get_tokens()
        headers = {"Authorization": f"Bearer {buyer_token}"}

        db = SessionLocal()
        product = db.query(Product).filter(Product.slug == "test-thanjavur-painting").first()
        db.close()

        # Add to Wishlist
        status_code, res = self.request("POST", f"/api/v1/wishlist/{product.id}", headers=headers)
        self.assertEqual(status_code, 201)
        self.assertEqual(res["status"], "success")

        # List Wishlist
        status_code, res = self.request("GET", "/api/v1/wishlist", headers=headers)
        self.assertEqual(status_code, 200)
        self.assertGreaterEqual(len(res["data"]), 1)

        # Remove from Wishlist
        status_code, res = self.request("DELETE", f"/api/v1/wishlist/{product.id}", headers=headers)
        self.assertEqual(status_code, 200)

    def test_04_order_lifecycle(self):
        buyer_token, artisan_token = self.get_tokens()
        buyer_headers = {"Authorization": f"Bearer {buyer_token}"}
        artisan_headers = {"Authorization": f"Bearer {artisan_token}"}

        db = SessionLocal()
        product = db.query(Product).filter(Product.slug == "test-thanjavur-painting").first()
        initial_stock = product.stock
        product_id = product.id
        db.close()

        # Add 2 items to cart
        self.request("POST", "/api/v1/cart/items", data={"product_id": product_id, "quantity": 2}, headers=buyer_headers)

        # Place order
        status_code, res = self.request(
            "POST",
            "/api/v1/orders",
            data={"shipping_address": "14 Cathedral Road, Chennai", "payment_method": "UPI"},
            headers=buyer_headers,
        )
        self.assertEqual(status_code, 201, str(res))
        order_data = res["data"]
        order_id = order_data["id"]
        self.assertEqual(order_data["status"], "PENDING")

        # Check stock deduction
        db = SessionLocal()
        updated_prod = db.query(Product).filter(Product.id == product_id).first()
        self.assertEqual(updated_prod.stock, initial_stock - 2)
        db.close()

        # Buyer View Orders
        status_code, res = self.request("GET", "/api/v1/orders", headers=buyer_headers)
        self.assertEqual(status_code, 200)
        self.assertTrue(any(o["id"] == order_id for o in res["data"]))

        # View Order Details
        status_code, res = self.request("GET", f"/api/v1/orders/{order_id}", headers=buyer_headers)
        self.assertEqual(status_code, 200)

        # Artisan View Incoming Orders
        status_code, res = self.request("GET", "/api/v1/orders", headers=artisan_headers)
        self.assertEqual(status_code, 200)

        # Status Progression: ACCEPTED -> PREPARING -> SHIPPED -> DELIVERED
        status_code, res = self.request("PUT", f"/api/v1/orders/{order_id}/status", data={"status": "ACCEPTED"}, headers=artisan_headers)
        self.assertEqual(status_code, 200)
        self.assertEqual(res["data"]["status"], "ACCEPTED")

        status_code, res = self.request("PUT", f"/api/v1/orders/{order_id}/status", data={"status": "PREPARING"}, headers=artisan_headers)
        self.assertEqual(status_code, 200)
        self.assertEqual(res["data"]["status"], "PREPARING")

        status_code, res = self.request(
            "PUT", f"/api/v1/orders/{order_id}/status?tracking_number=TRK998877", data={"status": "SHIPPED"}, headers=artisan_headers
        )
        self.assertEqual(status_code, 200)
        self.assertEqual(res["data"]["status"], "SHIPPED")

        status_code, res = self.request("PUT", f"/api/v1/orders/{order_id}/status", data={"status": "DELIVERED"}, headers=artisan_headers)
        self.assertEqual(status_code, 200)
        self.assertEqual(res["data"]["status"], "DELIVERED")

    def test_05_order_cancellation(self):
        buyer_token, _ = self.get_tokens()
        buyer_headers = {"Authorization": f"Bearer {buyer_token}"}

        db = SessionLocal()
        product = db.query(Product).filter(Product.slug == "test-thanjavur-painting").first()
        stock_before = product.stock
        product_id = product.id
        db.close()

        # Add item & place order
        self.request("POST", "/api/v1/cart/items", data={"product_id": product_id, "quantity": 1}, headers=buyer_headers)
        status_code, res = self.request(
            "POST",
            "/api/v1/orders",
            data={"shipping_address": "82 Race Course Road, Coimbatore", "payment_method": "CARD"},
            headers=buyer_headers,
        )
        self.assertEqual(status_code, 201)
        order_id = res["data"]["id"]

        # Cancel pending order
        status_code, res = self.request("DELETE", f"/api/v1/orders/{order_id}", headers=buyer_headers)
        self.assertEqual(status_code, 200)
        self.assertEqual(res["data"]["status"], "CANCELLED")

        # Verify stock restored
        db = SessionLocal()
        prod_after = db.query(Product).filter(Product.id == product_id).first()
        self.assertEqual(prod_after.stock, stock_before)
        db.close()

    def test_06_notifications(self):
        buyer_token, _ = self.get_tokens()
        headers = {"Authorization": f"Bearer {buyer_token}"}

        status_code, res = self.request("GET", "/api/v1/notifications", headers=headers)
        self.assertEqual(status_code, 200)
        notifications = res["data"]
        self.assertIsInstance(notifications, list)

        if notifications:
            n_id = notifications[0]["id"]
            status_code, res = self.request("PUT", f"/api/v1/notifications/{n_id}/read", headers=headers)
            self.assertEqual(status_code, 200)

        status_code, res = self.request("PUT", "/api/v1/notifications/read-all", headers=headers)
        self.assertEqual(status_code, 200)

    def test_07_openapi_swagger(self):
        status_code, spec = self.request("GET", "/api/v1/openapi.json")
        self.assertEqual(status_code, 200)
        self.assertIn("/api/v1/cart", spec["paths"])
        self.assertIn("/api/v1/wishlist", spec["paths"])
        self.assertIn("/api/v1/orders", spec["paths"])
        self.assertIn("/api/v1/notifications", spec["paths"])

if __name__ == "__main__":
    unittest.main()
