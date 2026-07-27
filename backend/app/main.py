from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

from app.routes.auth import router as auth_router
from app.routes.expense import router as expense_router
from app.routes.income import router as income_router
from app.routes.dashboard import router as dashboard_router
from app.routes.budget import router as budget_router
from app.routes.report import router as report_router
from app.routes.ai import router as ai_router

from app.core.exception_handler import register_exception_handlers
from app.core.middleware import log_requests

app = FastAPI(
    title="PennyWise AI",
    version="1.0.0",
    description="AI Powered Personal Finance Tracker",
)

Base.metadata.create_all(bind=engine)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Logging Middleware
app.middleware("http")(log_requests)

# Global Exception Handlers
register_exception_handlers(app)


@app.get("/")
def home():
    return {
        "message": "Welcome to PennyWise AI 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "Healthy"
    }


# API Routes
app.include_router(auth_router, prefix="/api")
app.include_router(expense_router, prefix="/api")
app.include_router(income_router, prefix="/api")
app.include_router(dashboard_router, prefix="/api")
app.include_router(budget_router, prefix="/api")
app.include_router(report_router, prefix="/api")
app.include_router(ai_router, prefix="/api")