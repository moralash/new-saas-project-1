from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid

from database import get_db
from models import Expense, ExpenseItem
from schemas import ExpenseCreate, ExpenseUpdate, ExpenseResponse, ExpenseItemCreate

router = APIRouter()


@router.get("/", response_model=List[ExpenseResponse])
async def get_expenses(
    outlet_id: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """Get all expenses, optionally filtered by outlet."""
    query = db.query(Expense)
    if outlet_id:
        query = query.filter(Expense.outlet_id == outlet_id)
    expenses = query.order_by(Expense.date.desc()).all()
    return expenses


@router.get("/{expense_id}", response_model=ExpenseResponse)
async def get_expense(expense_id: str, db: Session = Depends(get_db)):
    """Get a specific expense."""
    expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    return expense


@router.post("/", response_model=ExpenseResponse)
async def create_expense(expense: ExpenseCreate, db: Session = Depends(get_db)):
    """Create a new expense."""
    expense_id = str(uuid.uuid4())
    expense_data = expense.model_dump(exclude={"items"})
    
    db_expense = Expense(id=expense_id, **expense_data)
    db.add(db_expense)
    
    # Add expense items
    for item in expense.items:
        item_id = str(uuid.uuid4())
        db_item = ExpenseItem(id=item_id, expense_id=expense_id, **item.model_dump())
        db.add(db_item)
    
    db.commit()
    db.refresh(db_expense)
    return db_expense


@router.put("/{expense_id}", response_model=ExpenseResponse)
async def update_expense(expense_id: str, expense: ExpenseUpdate, db: Session = Depends(get_db)):
    """Update an expense."""
    db_expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not db_expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    
    update_data = expense.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_expense, key, value)
    
    db.commit()
    db.refresh(db_expense)
    return db_expense


@router.delete("/{expense_id}")
async def delete_expense(expense_id: str, db: Session = Depends(get_db)):
    """Delete an expense."""
    db_expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not db_expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    
    db.delete(db_expense)
    db.commit()
    return {"message": "Expense deleted successfully"}
