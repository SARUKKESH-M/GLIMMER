# GLIMMER — Direct Patronage & Living Heritage Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](LICENSE)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/Frontend-React_18-61DAFB.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF.svg)](https://vitejs.dev/)
[![SQLite/PostgreSQL](https://img.shields.io/badge/Database-SQLAlchemy_2.0-blue.svg)](https://www.sqlalchemy.org/)

> **GLIMMER** is an elite digital commerce and museum-quality storytelling platform connecting global art patrons directly with master artisan guilds in Tamil Nadu, India. By eliminating commercial middlemen, GLIMMER ensures **85%+ of direct financial proceeds** flow to artisan families while providing certified Geographical Indication (GI) provenance and 7-chapter documentary storytelling.

---

## 🏛️ Problem Statement

Traditional South Indian master artisans (such as 4th and 5th generation Sthapathis in Swamimalai and Thanjavur gold gilding artists) produce museum-grade royal court creations under ancient *Shilpa Shastras* canons. However, they face critical challenges:
1. **Exploitative Middlemen**: Commercial intermediaries take up to 70–80% of retail margins, leaving master artisan families struggling to sustain their ancestral craft.
2. **Lack of Provenance Verification**: High prevalence of machine-made mass duplicates dilutes authentic Geographical Indication (GI) craft heritage.
3. **Loss of Generational Lineage**: Younger generations are disincentivized from pursuing 45-to-120-day manual crafting lineages without direct patron connection and fair compensation.

---

## ✨ Solution & Key Features

GLIMMER solves these structural problems through a direct patron-to-guild commerce model paired with digital provenance verification:

- **7-Chapter Documentary Storytelling**: Interactive modal experience detailing Craft Origin, Master Artisan Profile, Sacred Materials, Day-by-Day Handcrafting Timeline, Patience & Time Required, Cultural Symbolism, and Signed GI Certificate.
- **Geographical Indication (GI) Provenance**: 100% verified GI certificate numbers registered directly with Tamil Nadu artisan guilds.
- **Direct Guild Financial Flow**: 85%+ of retail patronage funds flow directly to master craftsmen and guild apprentices.
- **Interactive Heritage Map**: Map-based exploration of Tamil Nadu craft hubs (Thanjavur, Swamimalai, Kanchipuram, Madurai, Chettinad, Mahabalipuram).
- **8-Century Historical Timeline**: Scroll-driven timeline with progressive vertical gold line fill detailing Chola, Nayak, Maratha, and living master eras.
- **Dual-Portal Ecosystem**: Specialized views for **Patrons/Buyers** (Discovery, Wishlist, Cart, Orders) and **Master Artisans** (Inventory Management, 7-Chapter Story Wizard, Order Fulfillment, Revenue Metrics).
- **Automated Event Notifications**: Polling-backed real-time status notifications for order updates (`PENDING` → `ACCEPTED` → `PREPARING` → `SHIPPED` → `DELIVERED`).

---

## 🖼️ Screenshots

*(Add screenshots here)*
- `documentation/assets/hero_landing.png`: Flagship Landing Hero & Interactive Heritage Map
- `documentation/assets/story_modal.png`: 7-Chapter Documentary Storytelling Modal
- `documentation/assets/marketplace.png`: GI-Certified Masterworks Marketplace
- `documentation/assets/timeline.png`: 8-Century Heritage Timeline of Tamil Nadu
- `documentation/assets/artisan_dashboard.png`: Master Artisan Studio Dashboard & Story Wizard

---

## 🏗️ System Architecture

```
[ React 18 Frontend ] ──(REST API / JSON)──> [ FastAPI Router ]
         │                                          │
   Context Services                            Services Layer
(Auth, Cart, Wishlist, Notifications)          (Cart, Orders, Auth)
         │                                          │
   React Components                         Repositories Layer
(ProductCard, Hero, Timeline)             (SQLAlchemy 2.0 Async ORM)
                                                    │
                                           [ SQLite / PostgreSQL ]
```

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 (Vite 8 build tool)
- **Styling**: Vanilla CSS Modules with custom Design System tokens (`src/styles/tokens.css`)
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **State Management**: React Context API (`AuthContext`, `UserContext`, `CartContext`, `NotificationContext`, `PortalContext`)

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **ORM & Database**: SQLAlchemy 2.0 (Async Engine) with Alembic Migrations
- **Database**: SQLite (Development) / PostgreSQL (Production)
- **Authentication**: JWT (JSON Web Tokens) with Passlib bcrypt hashing
- **Data Validation**: Pydantic V2 schemas

---

## 🚀 Installation & Getting Started

### Prerequisites
- Node.js (v18+) & npm (v9+)
- Python (v3.10+) & pip

### 1. Clone Repository
```bash
git clone https://github.com/your-username/glimmer.git
cd glimmer
```

### 2. Frontend Setup
```bash
# Install NPM dependencies
npm install

# Start Vite development server (localhost:5173)
npm run dev
```

### 3. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create Python virtual environment
python -m venv venv
# Activate virtual environment:
# Windows: venv\Scripts\activate
# Linux/macOS: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run Database Migrations
alembic upgrade head

# Start FastAPI Uvicorn dev server (localhost:8000)
uvicorn app.main:app --reload
```

---

## ⚙️ Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PROJECT_NAME="GLIMMER API"
SECRET_KEY="your-super-secret-jwt-key"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=1440
DATABASE_URL="sqlite+aiosqlite:///./glimmer.db"
CORS_ORIGINS="http://localhost:5173,http://localhost:3000"
```

---

## 📂 Folder Structure

```
GLIMMER/
├── backend/                  # FastAPI Backend Workspace
│   ├── app/
│   │   ├── api/routes/       # Auth, Cart, Wishlist, Orders, Notifications APIs
│   │   ├── core/             # Security, JWT, DB Config
│   │   ├── db/               # Session & Base ORM Models
│   │   ├── models/           # SQLAlchemy Models
│   │   ├── repositories/     # Database Queries (Selectinload ORM)
│   │   ├── schemas/          # Pydantic Schemas
│   │   └── services/         # Business Logic Layer
│   ├── alembic/              # Database Migrations
│   └── test_week10b_commerce.py # Integration Test Suite
├── src/                      # React 18 Frontend Workspace
│   ├── components/           # Cards, Forms, Common, Sections, Feedback Modals
│   ├── context/              # Auth, Cart, User, Notification, Portal Contexts
│   ├── pages/                # Public, Auth, Buyer, Artisan Pages
│   ├── routes/               # AppRoutes Navigation Mapping
│   ├── services/             # Axios/Fetch API Services
│   └── styles/               # Global CSS & Figma Design System Tokens
├── documentation/            # Official Project Documentation Suite
├── index.html                # Vite Entry Point
└── package.json              # Frontend Scripts & Dependencies
```

---

## 📚 API & Technical Documentation

Detailed documentation files are available in the `/documentation` directory:

- [API Documentation](documentation/API_DOCUMENTATION.md)
- [Database Architecture & ORM Schema](documentation/DATABASE_DOCUMENTATION.md)
- [User Manual (Buyer & Artisan Guides)](documentation/USER_MANUAL.md)
- [Installation Guide](documentation/INSTALLATION_GUIDE.md)
- [Deployment Guide (Vercel & Render)](documentation/DEPLOYMENT_GUIDE.md)
- [Project Statistics & Metrics](documentation/PROJECT_STATISTICS.md)

---

## 🔮 Future Scope

1. **Web3 Blockchain Provenance Tokens**: Minting NFT certificates of authenticity on low-carbon L2 chains for physical heritage masterworks.
2. **AR / 3D Altar Placement**: Augmented Reality preview allowing art patrons to project Thanjavur gold panels onto home temple altars.
3. **Guild Live Streams**: Direct livestreaming from Swamimalai bronze foundries during Panchaloha casting ceremonies.

---

## 👥 Contributors

- **Master Sthapathi Sharu** — Founder & Heritage Curator (5th Generation Sthapathi)
- **Master Hema** — Master Thanjavur Artist & Silk Weaver (4th Generation Lineage Master)
- **GLIMMER Core Engineering Team** — Direct Patronage Architecture & Platform Design

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- Dedicated to the sacred Sthapathis and master craftsmen of Tamil Nadu.
- Built with royal patronage inspiration from the Chola, Nayak, and Maratha dynasty court archives.
