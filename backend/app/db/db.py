from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv
import os

load_dotenv()

# Get DATABASE_URL from .env
DATABASE_URL = os.getenv("db_url")

DATABASE_URL = "postgresql+psycopg2://postgres:55555@localhost:5432/netflix_db"
print('DB Connection: ',DATABASE_URL)

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()