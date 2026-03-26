from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.database import get_db
from app.services import analytics, insights

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.get("/metrics")
def get_metrics(db: Session = Depends(get_db)):
    return analytics.get_dashboard_metrics(db)

@router.get("/revenue-by-gender")
def get_revenue_gender(db: Session = Depends(get_db)):
    return analytics.revenue_by_gender(db)

@router.get("/revenue-by-category")
def get_revenue_category(db: Session = Depends(get_db)):
    return analytics.revenue_by_category(db)

@router.get("/revenue-by-age-group")
def get_revenue_age_group(db: Session = Depends(get_db)):
    return analytics.revenue_by_age_group(db)

@router.get("/high-spending-discount-users")
def get_high_spending_discount(db: Session = Depends(get_db)):
    return analytics.high_spending_discount_users(db)

@router.get("/top-rated-products")
def get_top_rated(db: Session = Depends(get_db)):
    return analytics.top_rated_products(db)

@router.get("/shipping-impact")
def get_shipping(db: Session = Depends(get_db)):
    return analytics.shipping_impact(db)

@router.get("/subscription-analysis")
def get_subscription(db: Session = Depends(get_db)):
    return analytics.subscription_analysis(db)

@router.get("/discount-reliance")
def get_discount(db: Session = Depends(get_db)):
    return analytics.discount_reliance(db)

@router.get("/customer-segmentation")
def get_segmentation(db: Session = Depends(get_db)):
    return analytics.customer_segmentation(db)

@router.get("/category-bestsellers")
def get_bestsellers(db: Session = Depends(get_db)):
    return analytics.category_bestsellers(db)

@router.get("/insights")
def get_intelligent_insights(db: Session = Depends(get_db)):
    return {"insights": insights.generate_insights(db)}

@router.get("/directory")
def get_customer_directory(db: Session = Depends(get_db)):
    from app.models import Customer
    return db.query(Customer).order_by(Customer.id.desc()).limit(100).all()
