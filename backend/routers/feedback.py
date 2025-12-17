from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from database import get_db
from models import Feedback
from schemas import FeedbackResponse

router = APIRouter()


@router.get("/", response_model=List[FeedbackResponse])
async def get_feedback(
    outlet_id: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """Get all feedback, optionally filtered by outlet."""
    query = db.query(Feedback)
    if outlet_id:
        query = query.filter(Feedback.outlet_id == outlet_id)
    feedbacks = query.order_by(Feedback.date.desc()).all()
    return feedbacks
