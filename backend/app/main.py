from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.ingestion.embedder import Embedder
from app.db.db import engine, Base,SessionLocal
from app import models 
from app.routes import user_router,chat_router
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Loading embedding model...")
    app.state.embedder = Embedder("sentence-transformers/all-MiniLM-L6-v2")
    yield
    print("Shutting down...")

app = FastAPI(lifespan=lifespan,title="Netflix RAG Ingestion API")

origins = [
    # "http://localhost.tiangolo.com",
    # "https://localhost.tiangolo.com",
    "http://localhost:3000",  # Next.js dev server
    "http://127.0.0.1:3000",
    "http://localhost:5173",  # Next.js dev server
    "http://127.0.0.1:5173"

]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# @app.middleware("http")
# async def add_process_time_header(request: Request, call_next):
#     start_time = time.perf_counter()
#     response = await call_next(request)
#     process_time = time.perf_counter() - start_time
#     response.headers["X-Process-Time"] = str(process_time)
#     return response



app.include_router(user_router)
app.include_router(chat_router)





