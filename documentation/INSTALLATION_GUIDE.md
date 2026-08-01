# GLIMMER — Complete Step-by-Step Installation Guide

This guide covers installing and configuring GLIMMER locally for both development and production environments.

---

## 📋 System Prerequisites

Ensure your machine meets the following requirements:

| Tool | Minimum Version | Recommended Version |
|---|---|---|
| **Node.js** | v18.0.0+ | v20.x LTS |
| **npm** | v9.0.0+ | v10.x |
| **Python** | v3.10+ | v3.11+ |
| **Git** | v2.30+ | Latest |

---

## 📥 1. Repository Setup

Clone the repository to your local workspace:

```bash
git clone https://github.com/your-username/glimmer.git
cd glimmer
```

---

## 💻 2. Frontend Installation & Execution

1. **Install Node Dependencies**:
   ```bash
   npm install
   ```

2. **Start Frontend Dev Server**:
   ```bash
   npm run dev
   ```
   The Vite dev server will start at `http://localhost:5173`.

3. **Verify Production Build**:
   ```bash
   npm run build
   ```
   This compiles production assets into `dist/` in under 1 second.

---

## 🐍 3. Backend Installation & Execution

1. **Navigate to Backend Workspace**:
   ```bash
   cd backend
   ```

2. **Create Python Virtual Environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate Virtual Environment**:
   - **Windows**:
     ```powershell
     .\venv\Scripts\activate
     ```
   - **Linux / macOS**:
     ```bash
     source venv/bin/activate
     ```

4. **Install Python Requirements**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Configure Environment Variables**:
   Create a `.env` file inside `backend/`:
   ```env
   PROJECT_NAME="GLIMMER API"
   SECRET_KEY="glimmer-secret-key-change-in-production"
   ALGORITHM="HS256"
   ACCESS_TOKEN_EXPIRE_MINUTES=1440
   DATABASE_URL="sqlite+aiosqlite:///./glimmer.db"
   CORS_ORIGINS="http://localhost:5173,http://localhost:3000"
   ```

6. **Run Database Migrations**:
   ```bash
   alembic upgrade head
   ```

7. **Launch FastAPI Server**:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   Interactive Swagger documentation will be available at `http://localhost:8000/docs`.

---

## 🧪 4. Running Backend Integration Tests

To run the automated Week 10B commerce integration test suite:

```bash
python backend/test_week10b_commerce.py
```
Expected output: `Ran 7 tests in ~2.5s - OK`.
