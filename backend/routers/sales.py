from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from database import get_db
from models import Bill
from schemas import BillResponse

router = APIRouter()


@router.get("/", response_model=List[BillResponse])
async def get_bills(
    outlet_id: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """Get all sales/bills, optionally filtered by outlet."""
    query = db.query(Bill)
    if outlet_id:
        query = query.filter(Bill.outlet_id == outlet_id)
    bills = query.order_by(Bill.date.desc()).all()
    return bills
