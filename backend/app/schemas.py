from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class CustomerBase(BaseModel):
    customer_id: str
    gender: str
    age: int
    age_group: str
    category: str
    purchase_amount: float
    purchase_frequency_days: int
    shipping_type: str
    subscription_status: str
    discount_applied: str
    rating: float

class CustomerResponse(CustomerBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True
