# GLIMMER — Project Metrics & Architecture Statistics

This document summarizes the quantitative technical specifications and architecture metrics of GLIMMER.

---

## 📊 Summary Metrics

| Category | Metric Count | Details |
|---|---|---|
| **Total Frontend Pages** | **18 Pages** | Public (6), Auth (2), Buyer (5), Artisan (5) |
| **User Roles & Permissions** | **3 Roles** | `BUYER` (Patron), `ARTISAN` (Master Craftsman), `ADMIN` |
| **Frontend React Components** | **28 Components** | Common, Cards, Sections, Modals, Forms |
| **React Context Providers** | **5 Contexts** | `AuthProvider`, `UserProvider`, `NotificationProvider`, `CartProvider`, `PortalProvider` |
| **Backend REST API Endpoints** | **16 Endpoints** | Auth, Cart, Wishlist, Orders, Notifications, Products, Stories |
| **Database Tables** | **7 Tables** | `users`, `products`, `carts`, `cart_items`, `orders`, `order_items`, `notifications` |
| **Documentary Story Chapters** | **7 Chapters** | Origin, Artisan, Materials, Process, Time, Meaning, GI Certificate |
| **Timeline Historical Eras** | **6 Eras** | Chola, Nayak, Maratha, Guild Workshops, Master Sharu, Master Hema |
| **Commerce Modules** | **4 Modules** | Persistent Cart, Wishlist, Direct Orders, Event Notifications |
| **Vite Production Build Time** | **< 600ms** | 1,889 modules compiled with 0 errors |
| **Backend Integration Suite** | **7/7 Passed** | 100% test pass rate (`OK`) |
| **Production Readiness** | **100%** | Pre-Week 11 QA Completed |
