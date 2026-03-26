from sqlalchemy.orm import Session
from app.services.analytics import (
    revenue_by_age_group, discount_reliance, subscription_analysis
)

def generate_insights(db: Session):
    insights = []
    
    # Rule 1: Age group spending differences
    age_groups = revenue_by_age_group(db)
    if len(age_groups) > 1:
        sorted_age_groups = sorted(age_groups, key=lambda x: x['revenue'], reverse=True)
        top_group = sorted_age_groups[0]
        insights.append(f"Users aged {top_group['age_group']} are generating the highest revenue: ${top_group['revenue']:,.2f}.")
        
    # Rule 2: Discounts increase/decrease sales
    discounts = discount_reliance(db)
    yes_avg = next((d['avg_purchase'] for d in discounts if d['discount_applied'] == 'Yes'), 0)
    no_avg = next((d['avg_purchase'] for d in discounts if d['discount_applied'] == 'No'), 0)
    if yes_avg > no_avg and no_avg > 0:
        percent = ((yes_avg - no_avg) / no_avg) * 100
        insights.append(f"Discounts increase average purchase value by {percent:.1f}%.")
    elif no_avg > yes_avg and yes_avg > 0:
        percent = ((no_avg - yes_avg) / yes_avg) * 100
        insights.append(f"Interestingly, non-discount purchases are {percent:.1f}% higher on average.")
        
    # Rule 3: Subscription impact
    subs = subscription_analysis(db)
    sub_count = next((s['count'] for s in subs if s['subscription_status'] == 'Yes'), 0)
    total_count = sum(s['count'] for s in subs)
    if total_count > 0:
        sub_percent = (sub_count / total_count) * 100
        insights.append(f"{sub_percent:.1f}% of your customers are subscribers. " + 
                       ("Consider campaigns to boost this." if sub_percent < 30 else "Great subscription retention!"))

    if not insights:
        insights.append("Upload more data to generate intelligent insights.")
        
    return insights
