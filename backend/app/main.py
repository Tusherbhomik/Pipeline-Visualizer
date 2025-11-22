from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routes import auth_router, github_router
from .config import get_settings

settings = get_settings()

app = FastAPI(
    title="Pipeline Visualizer API",
    description="API for visualizing GitHub Actions pipelines",
    version="1.0.0"
)

# CORS configuration - allow frontend origins
allowed_origins = [
    "http://localhost:5173",  # Vite dev server
    "http://localhost:3000",
    settings.frontend_url,
]

# Add pattern for Vercel preview deployments
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://.*\.vercel\.app",  # Allow all Vercel preview URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(github_router)


@app.get("/")
async def root():
    return {
        "message": "Pipeline Visualizer API",
        "docs": "/docs",
        "health": "ok"
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
