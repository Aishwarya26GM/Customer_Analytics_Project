from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password_hash = Column(String)

class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(String, unique=True, index=True)
    gender = Column(String)
    age = Column(Integer)
    age_group = Column(String)
    category = Column(String)
    purchase_amount = Column(Float)
    purchase_frequency_days = Column(Integer)
    shipping_type = Column(String)
    subscription_status = Column(String)
    discount_applied = Column(String)
    rating = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)

class UploadLog(Base):
    __tablename__ = "upload_logs"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String)
    upload_date = Column(DateTime, default=datetime.utcnow)
    status = Column(String) # SUCCESS, FAILED
    records_processed = Column(Integer)
