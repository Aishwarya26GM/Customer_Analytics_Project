from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.data_processing import process_and_store_csv

router = APIRouter(prefix="/data", tags=["data"])

@router.post("/upload")
async def upload_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed.")
    
    content = await file.read()
    try:
        result = process_and_store_csv(content, file.filename, db)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
