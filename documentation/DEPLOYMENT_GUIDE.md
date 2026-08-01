# GLIMMER — Production Deployment Guide

This document details the production deployment process for the React Vite frontend (Vercel) and FastAPI backend (Render / Railway / Docker).

---

## 🌐 1. Frontend Deployment (Vercel)

### Option A: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B: Vercel GitHub Integration
1. Connect your GitHub repository to Vercel.
2. Set Build Settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add Environment Variable:
   - `VITE_API_BASE_URL` = `https://your-backend-api.onrender.com/api/v1`

---

## ⚡ 2. Backend Deployment (Render / Railway)

### Deploying to Render
1. Create a **New Web Service** on Render.
2. Select repository and set root directory to `backend/`.
3. Set environment variables:
   - `DATABASE_URL` = `postgresql+asyncpg://user:pass@host:5432/glimmer`
   - `SECRET_KEY` = `<strong_random_jwt_secret>`
   - `CORS_ORIGINS` = `https://your-app.vercel.app`
4. Set Build and Start Commands:
   - **Build Command**: `pip install -r requirements.txt && alembic upgrade head`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

---

## 🐳 3. Docker Container Deployment

Create a `backend/Dockerfile`:

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run container:
```bash
docker build -t glimmer-backend ./backend
docker run -d -p 8000:8000 --env-file backend/.env glimmer-backend
```

---

## 🛠️ Troubleshooting

1. **CORS Error in Browser**: Ensure `CORS_ORIGINS` in backend environment includes your exact production frontend URL (without trailing slash).
2. **SQLite Migration Warning**: In production, PostgreSQL with `asyncpg` is recommended over SQLite.
