# GLIMMER — FastAPI Backend Architecture

Production-ready FastAPI backend foundation for GLIMMER — Premium Tamil Nadu Artisan Marketplace & Storytelling Experience.

## Project Structure

```
backend/
├── app/
│   ├── api/
│   │   ├── routes/          # API Endpoint Routers (Auth, Users, Products, Stories, Orders, Artisans, Dashboard, Analytics, Certificates)
│   │   ├── dependencies/    # Dependency Injection (Auth, DB, Permissions)
│   │   └── __init__.py
│   ├── core/                # Core Configuration, Security, Logging, Constants
│   ├── database/            # SQLAlchemy Engine, Session Factory, Base Model
│   ├── models/              # ORM Models (Week 9)
│   ├── schemas/             # Pydantic Schemas (Week 9)
│   ├── repositories/        # Repository Pattern (Week 9)
│   ├── services/            # Service Layer Logic (Week 9)
│   ├── middleware/          # Custom Middleware (CORS, Error Logging)
│   ├── utils/               # Utilities & Helpers
│   ├── uploads/             # Static Media Upload Directories
│   └── main.py              # Application Entrypoint & OpenAPI Swagger Config
├── requirements.txt
├── .env.example
└── README.md
```

## Running Locally

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Swagger API documentation available at: `http://127.0.0.1:8000/docs`
