from fastapi import FastAPI
from app.routes import router
from app.db import init_db

app = FastAPI(
    title="Cogniflow Gateway",
    version="1.0.0"
)

# Initialize database
init_db()

# Include API routes
app.include_router(router)

