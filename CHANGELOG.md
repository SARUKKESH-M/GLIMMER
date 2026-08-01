# GLIMMER Changelog

All notable changes to the GLIMMER Direct Patronage & Living Heritage Platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-08-01 (Final Release)

### Added
- **Complete Pre-Week 11 QA & Polish**: 18 pages verified with zero console errors and 100% production build readiness.
- **Museum-Quality UX Enhancements**:
  - Scroll-driven reveal keyframe animations (`fadeInUp`, `scaleUp`) with `@media (prefers-reduced-motion: reduce)`.
  - Numerical count-up animations (`<AnimatedCounter />`) for heritage years, artisans, GI certificates, and direct financial proceeds metrics.
  - Progressive vertical gold timeline line filling (`.timelineLineProgress`) and active milestone pulse highlighting (`.activeDot`) on `HeritageTimelinePage`.
  - Sticky reading progress bar (`0%` to `100%`) and chapter jump navigation in `StoryDocumentaryModal`.
  - Product Card gold accent shadow glow (`var(--shadow-gold)`), gentle hover elevation, image scale zoom (`1.06`), and wishlist heartbeat animation (`heartBeat`).
  - Flagship 7 Pillars of Heritage Transparency Section (`CraftTransparencySection.jsx`) explaining crafting methods, sacred raw materials, hours required, GI tags, signed physical provenance certificates, and 85%+ direct financial proceeds.
  - Shimmering gradient loading states (`<SkeletonLoader />`).
- **Critical React Context Fix**: Provider tree hierarchy corrected in `App.jsx` so `AuthProvider` wraps all child context providers (`UserProvider`, `NotificationProvider`, `CartProvider`, `PortalProvider`).

---

## [0.8.0] - 2026-08-01 (Week 10B Commerce Integration)

### Added
- **Cart API & Backend Service**: Full persistent shopping cart endpoints (`GET`, `POST`, `PUT`, `DELETE`) with stock limit validation.
- **Wishlist API & Context**: Backend-synced wishlist toggling and persistence.
- **Direct Orders & Stock Lifecycle**: Order placement (`POST /orders`), stock deduction, cancellation stock restoration, and status updates (`PENDING` → `ACCEPTED` → `PREPARING` → `SHIPPED` → `DELIVERED`).
- **Automated Event Notifications**: Polling-backed real-time notification service for order status updates.
- **Integration Test Suite**: Standalone test runner (`backend/test_week10b_commerce.py`) passing 7/7 tests (`OK`).

---

## [0.5.0] - 2026-07-25 (Week 10A Authentication & Core APIs)

### Added
- **JWT Authentication Architecture**: User registration, login, token refresh, and role validation (`BUYER`, `ARTISAN`, `ADMIN`).
- **SQLAlchemy 2.0 Repositories**: Async ORM query layer using `selectinload()` for efficient Eager loading of cart, wishlist, and order items.
- **Pydantic V2 Schemas**: Strict request/response data validation schemas.

---

## [0.1.0] - 2026-07-15 (Week 8 & 9 Foundation & Design System)

### Added
- **Figma Design Tokens**: Base design system tokens in `src/styles/tokens.css` (Colors, Typography, Spacing Grid, Border Radii, Elevation Shadows).
- **Core React UI Components**: Button, Badge, Avatar, PriceLabel, TextInput, TextArea, Dropdown, FileUpload, SmartImage, ProductGrid, SectionHeader.
- **Initial Database Architecture**: SQLite database schema setup with Alembic migrations.
