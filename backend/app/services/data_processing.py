import pandas as pd
import io
from sqlalchemy.orm import Session
from app.models import Customer, UploadLog
import re

def to_snake_case(name):
    s1 = re.sub('(.)([A-Z][a-z]+)', r'\1_\2', name)
    return re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1).lower().replace(' ', '_')

def process_and_store_csv(file_content: bytes, filename: str, db: Session):
    try:
        df = pd.read_csv(io.BytesIO(file_content))
        
        # 1. Convert columns to snake_case
        df.columns = [to_snake_case(col) for col in df.columns]
        
        # Determine necessary columns. If they don't exist, try to map them or raise error.
        # But for robustness, let's ensure we just keep what matches our schema.
        expected_cols = [
            'customer_id', 'gender', 'age', 'category', 'purchase_amount',
            'shipping_type', 'subscription_status', 'discount_applied', 'rating', 'previous_purchases'
        ]
        
        # Handle missing values (category-wise median for numeric)
        for col in df.select_dtypes(include=['number']).columns:
            if 'category' in df.columns:
                df[col] = df.groupby('category')[col].transform(lambda x: x.fillna(x.median()))
            else:
                df[col] = df[col].fillna(df[col].median())
                
        for col in df.select_dtypes(include=['object']).columns:
            df[col] = df[col].fillna("Unknown")
        
        # Create age_group
        if 'age' in df.columns:
            bins = [0, 18, 25, 35, 50, 65, 100]
            labels = ['0-18', '19-25', '26-35', '36-50', '51-65', '65+']
            df['age_group'] = pd.cut(df['age'], bins=bins, labels=labels, right=True).astype(str)
        else:
            df['age_group'] = 'Unknown'
            
        # Create purchase_frequency_days (mocking this if not available directly, e.g. deriving from previous purchases)
        if 'previous_purchases' in df.columns:
            df['purchase_frequency_days'] = (365 / (df['previous_purchases'] + 1)).astype(int)
        else:
            df['purchase_frequency_days'] = 30 # default
            
        # Clean up columns and ensure only required exist
        db_cols = [
            'customer_id', 'gender', 'age', 'age_group', 'category', 'purchase_amount', 
            'purchase_frequency_days', 'shipping_type', 'subscription_status', 'discount_applied', 'rating'
        ]
        for c in db_cols:
            if c not in df.columns:
                # Add missing column with default empty/0
                if c in ['age', 'purchase_frequency_days']:
                    df[c] = 0
                elif c in ['purchase_amount', 'rating']:
                    df[c] = 0.0
                else:
                    df[c] = 'Unknown'
                    
        df = df[db_cols]
        
        # Clear existing data so that subsequent uploads don't violate unique constraints on customer_id
        db.query(Customer).delete()
        
        records = df.to_dict(orient='records')
        db.bulk_insert_mappings(Customer, records)
        
        upload_log = UploadLog(filename=filename, status="SUCCESS", records_processed=len(records))
        db.add(upload_log)
        db.commit()
        return {"status": "success", "records_processed": len(records)}
    except Exception as e:
        upload_log = UploadLog(filename=filename, status="FAILED", records_processed=0)
        db.add(upload_log)
        db.commit()
        raise e
