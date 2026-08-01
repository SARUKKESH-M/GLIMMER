# GLIMMER — Comprehensive Directory & File Structure

This document presents the complete codebase tree for the GLIMMER application.

```
GLIMMER/
├── backend/
│   ├── alembic/
│   │   ├── versions/                  # Database migration revision files
│   │   ├── env.py                     # Alembic env setup
│   │   └── script.py.mako
│   ├── app/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   ├── api.py             # Router aggregator
│   │   │   │   ├── auth.py            # Auth & JWT routes
│   │   │   │   ├── cart.py            # Cart CRUD endpoints
│   │   │   │   ├── notifications.py   # Notification endpoints
│   │   │   │   ├── orders.py          # Orders & status routes
│   │   │   │   ├── products.py        # Masterwork product catalog
│   │   │   │   ├── stories.py         # 7-Chapter documentary stories
│   │   │   │   ├── users.py           # User profiles & artisans
│   │   │   │   └── wishlist.py        # Wishlist endpoints
│   │   ├── core/
│   │   │   ├── config.py              # Settings & ENV reader
│   │   │   ├── database.py            # Async SQLAlchemy Engine & Session
│   │   │   └── security.py            # Password hashing & JWT generation
│   │   ├── db/
│   │   │   └── base_class.py          # SQLAlchemy Declarative Base
│   │   ├── models/                    # Database ORM Models
│   │   │   ├── cart.py
│   │   │   ├── notification.py
│   │   │   ├── order.py
│   │   │   ├── product.py
│   │   │   ├── story.py
│   │   │   ├── user.py
│   │   │   └── wishlist.py
│   │   ├── repositories/              # Database Repository Queries
│   │   │   ├── cart_repository.py
│   │   │   ├── notification_repository.py
│   │   │   ├── order_repository.py
│   │   │   └── wishlist_repository.py
│   │   ├── schemas/                   # Pydantic V2 Models
│   │   │   ├── auth.py
│   │   │   ├── commerce.py
│   │   │   └── product.py
│   │   ├── services/                  # Business Logic Layer
│   │   │   ├── cart_service.py
│   │   │   ├── notification_service.py
│   │   │   ├── order_service.py
│   │   │   └── wishlist_service.py
│   │   └── main.py                    # FastAPI Application Instance
│   ├── alembic.ini
│   ├── glimmer.db                     # SQLite Database File
│   ├── requirements.txt               # Python Dependencies
│   └── test_week10b_commerce.py       # Integration Test Runner
├── documentation/                     # Technical & User Documentation Suite
│   ├── assets/                        # Diagrams & Screenshot Placeholders
│   ├── API_DOCUMENTATION.md
│   ├── CHANGELOG.md
│   ├── CONTRIBUTING.md
│   ├── DATABASE_DOCUMENTATION.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── INSTALLATION_GUIDE.md
│   ├── LICENSE
│   ├── PROJECT_STATISTICS.md
│   ├── PROJECT_STRUCTURE.md
│   ├── README.md
│   └── USER_MANUAL.md
├── src/
│   ├── components/
│   │   ├── cards/                     # ProductCard, ArtisanCard
│   │   ├── common/                    # Button, Badge, Avatar, PriceLabel, SmartImage, AnimatedCounter, SkeletonLoader
│   │   ├── feedback/                  # StoryDocumentaryModal
│   │   ├── forms/                     # TextInput, TextArea, Dropdown, FileUpload
│   │   ├── navigation/                # Navbar, Footer
│   │   └── sections/                  # HeroSection, HeritageMapSection, ProductGrid, SectionHeader, CraftTransparencySection
│   ├── config/
│   │   └── constants.js               # App routes, craft disciplines, pricing tokens
│   ├── context/                       # React Context Providers
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── NotificationContext.jsx
│   │   ├── PortalContext.jsx
│   │   └── UserContext.jsx
│   ├── data/
│   │   └── mockData.js                # Initial seed products & artisans
│   ├── hooks/
│   │   └── useIntersectionObserver.js # Custom observer hook for scroll reveals
│   ├── pages/                         # 18 Application Pages
│   │   ├── artisan/                   # Artisan Dashboard, MyProducts, ManageCraft, StoryWizard, ManageOrders
│   │   ├── authentication/            # Login, Register
│   │   ├── buyer/                     # BuyerDashboard, BuyerProfile, CartPage, CheckoutPage, OrderSuccess
│   │   └── public/                    # Landing, Marketplace, ProductDetails, Discover, HeritageTimeline, About
│   ├── routes/
│   │   └── AppRoutes.jsx              # React Router Mapping
│   ├── services/                      # Axios/Fetch API Services
│   │   ├── authService.js
│   │   ├── cartService.js
│   │   ├── notificationService.js
│   │   ├── orderService.js
│   │   └── wishlistService.js
│   ├── styles/                        # Figma Design Tokens & Global CSS
│   │   ├── global.css
│   │   └── tokens.css
│   ├── utils/
│   │   ├── imageHelpers.js            # Image fallback handlers & Heritage URLs
│   │   └── storage.js                 # LocalStorage persistence utility
│   ├── App.jsx                        # Context Provider Hierarchy & Entry
│   └── main.jsx                       # React DOM Client Mount
├── CHANGELOG.md
├── CONTRIBUTING.md
├── index.html
├── LICENSE
├── package.json
├── README.md
└── vite.config.js
```
