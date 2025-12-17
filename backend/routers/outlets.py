from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import uuid

from database import get_db
from models import Outlet
from schemas import OutletCreate, OutletUpdate, OutletResponse

router = APIRouter()


@router.get("/", response_model=List[OutletResponse])
async def get_outlets(db: Session = Depends(get_db)):
    """Get all outlets."""
    outlets = db.query(Outlet).all()
    return outlets


@router.get("/{outlet_id}", response_model=OutletResponse)
async def get_outlet(outlet_id: str, db: Session = Depends(get_db)):
    """Get a specific outlet."""
    outlet = db.query(Outlet).filter(Outlet.id == outlet_id).first()
    if not outlet:
        raise HTTPException(status_code=404, detail="Outlet not found")
    return outlet


@router.post("/", response_model=OutletResponse)
async def create_outlet(outlet: OutletCreate, db: Session = Depends(get_db)):
    """Create a new outlet."""
    db_outlet = Outlet(id=str(uuid.uuid4()), **outlet.model_dump())
    db.add(db_outlet)
    db.commit()
    db.refresh(db_outlet)
    return db_outlet


@router.put("/{outlet_id}", response_model=OutletResponse)
async def update_outlet(outlet_id: str, outlet: OutletUpdate, db: Session = Depends(get_db)):
    """Update an outlet."""
    db_outlet = db.query(Outlet).filter(Outlet.id == outlet_id).first()
    if not db_outlet:
        raise HTTPException(status_code=404, detail="Outlet not found")
    
    update_data = outlet.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_outlet, key, value)
    
    db.commit()
    db.refresh(db_outlet)
    return db_outlet


@router.delete("/{outlet_id}")
async def delete_outlet(outlet_id: str, db: Session = Depends(get_db)):
    """Delete an outlet."""
    db_outlet = db.query(Outlet).filter(Outlet.id == outlet_id).first()
    if not db_outlet:
        raise HTTPException(status_code=404, detail="Outlet not found")
    
    db.delete(db_outlet)
    db.commit()
    return {"message": "Outlet deleted successfully"}
