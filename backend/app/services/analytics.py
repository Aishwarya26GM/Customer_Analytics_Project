from sqlalchemy import text
from sqlalchemy.orm import Session

def get_dashboard_metrics(db: Session):
    res = db.execute(text("SELECT SUM(purchase_amount) as rev, COUNT(id) as cust, AVG(rating) as avg_rating FROM customers")).fetchone()
    return {
        "total_revenue": res.rev or 0,
        "total_customers": res.cust or 0,
        "average_rating": round(res.avg_rating or 0, 2)
    }

def revenue_by_gender(db: Session):
    res = db.execute(text("SELECT gender, SUM(purchase_amount) as revenue FROM customers GROUP BY gender")).fetchall()
    return [{"gender": r.gender, "revenue": r.revenue} for r in res]

def revenue_by_category(db: Session):
    res = db.execute(text("SELECT category, SUM(purchase_amount) as revenue FROM customers GROUP BY category")).fetchall()
    return [{"category": r.category, "revenue": r.revenue} for r in res]

def high_spending_discount_users(db: Session):
    res = db.execute(text("SELECT * FROM customers WHERE discount_applied = 'Yes' ORDER BY purchase_amount DESC LIMIT 10")).fetchall()
    return [dict(r._mapping) for r in res]

def top_rated_products(db: Session):
    res = db.execute(text("SELECT category, AVG(rating) as avg_rating FROM customers GROUP BY category ORDER BY avg_rating DESC")).fetchall()
    return [{"category": r.category, "avg_rating": round(r.avg_rating, 2)} for r in res]

def shipping_impact(db: Session):
    res = db.execute(text("SELECT shipping_type, AVG(purchase_amount) as avg_purchase, COUNT(*) as count FROM customers GROUP BY shipping_type")).fetchall()
    return [{"shipping_type": r.shipping_type, "avg_purchase": round(r.avg_purchase, 2), "count": r.count} for r in res]

def subscription_analysis(db: Session):
    res = db.execute(text("SELECT subscription_status, SUM(purchase_amount) as revenue, COUNT(*) as count FROM customers GROUP BY subscription_status")).fetchall()
    return [{"subscription_status": r.subscription_status, "revenue": r.revenue, "count": r.count} for r in res]

def discount_reliance(db: Session):
    res = db.execute(text("SELECT discount_applied, AVG(purchase_amount) as avg_purchase FROM customers GROUP BY discount_applied")).fetchall()
    return [{"discount_applied": r.discount_applied, "avg_purchase": round(r.avg_purchase, 2)} for r in res]

def customer_segmentation(db: Session): # CTE
    query = """
    WITH segments AS (
        SELECT id, purchase_amount,
        CASE 
            WHEN purchase_amount > 100 THEN 'High Value'
            WHEN purchase_amount between 50 and 100 THEN 'Medium Value'
            ELSE 'Low Value'
        END as segment
        FROM customers
    )
    SELECT segment, COUNT(*) as count, SUM(purchase_amount) as total_revenue
    FROM segments
    GROUP BY segment
    """
    res = db.execute(text(query)).fetchall()
    return [{"segment": r.segment, "count": r.count, "total_revenue": r.total_revenue} for r in res]

def category_bestsellers(db: Session): # Window Function
    query = """
    WITH ranked AS (
        SELECT id, customer_id, category, purchase_amount,
        RANK() OVER(PARTITION BY category ORDER BY purchase_amount DESC) as rank
        FROM customers
    )
    SELECT * FROM ranked WHERE rank <= 3
    """
    res = db.execute(text(query)).fetchall()
    return [dict(r._mapping) for r in res]

def revenue_by_age_group(db: Session):
    res = db.execute(text("SELECT age_group, SUM(purchase_amount) as revenue FROM customers GROUP BY age_group")).fetchall()
    return [{"age_group": r.age_group, "revenue": r.revenue} for r in res]
