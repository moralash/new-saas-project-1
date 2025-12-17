from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from database import engine, Base
from routers import auth, outlets, expenses, employees, inventory, sales, feedback, ai


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create database tables on startup
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="CostIQ API",
    description="AI-Powered Restaurant Intelligence Backend",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000",  # Alternative dev port
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(outlets.router, prefix="/api/outlets", tags=["Outlets"])
app.include_router(expenses.router, prefix="/api/expenses", tags=["Expenses"])
app.include_router(employees.router, prefix="/api/employees", tags=["Employees"])
app.include_router(inventory.router, prefix="/api/inventory", tags=["Inventory"])
app.include_router(sales.router, prefix="/api/sales", tags=["Sales"])
app.include_router(feedback.router, prefix="/api/feedback", tags=["Feedback"])
app.include_router(ai.router, prefix="/api/ai", tags=["AI Services"])


@app.get("/")
async def root():
    return {"message": "Welcome to CostIQ API", "docs": "/docs"}


@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}
