# from sqlalchemy import Column, Integer,String, ForeignKey,Boolean,Enum
# from app.db.db import Base
# import enum

from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
# from datetime import datetime
from datetime import datetime, timezone

from app.db.db import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    # created_at = Column(DateTime, default=datetime.utcnow)
    created_at = Column(
    DateTime(timezone=True),
    default=lambda: datetime.now(timezone.utc)
)

    chats = relationship("Chat", back_populates="user", cascade="all, delete")
    
