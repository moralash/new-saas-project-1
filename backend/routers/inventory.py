from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid

from database import get_db
from models import InventoryItem
from schemas import InventoryItemCreate, InventoryItemUpdate, InventoryItemResponse

router = APIRouter()


@router.get("/", response_model=List[InventoryItemResponse])
async def get_inventory(
    outlet_id: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """Get all inventory items, optionally filtered by outlet."""
    query = db.query(InventoryItem)
    if outlet_id:
        query = query.filter(InventoryItem.outlet_id == outlet_id)
    items = query.all()
    return items


@router.get("/{item_id}", response_model=InventoryItemResponse)
async def get_inventory_item(item_id: str, db: Session = Depends(get_db)):
    """Get a specific inventory item."""
    item = db.query(InventoryItem).filter(InventoryItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
    return item


@router.post("/", response_model=InventoryItemResponse)
async def create_inventory_item(item: InventoryItemCreate, db: Session = Depends(get_db)):
    """Create a new inventory item."""
    db_item = InventoryItem(id=str(uuid.uuid4()), **item.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


@router.put("/{item_id}", response_model=InventoryItemResponse)
async def update_inventory_item(item_id: str, item: InventoryItemUpdate, db: Session = Depends(get_db)):
    """Update an inventory item."""
    db_item = db.query(InventoryItem).filter(InventoryItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
    
    update_data = item.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_item, key, value)
    
    db.commit()
    db.refresh(db_item)
    return db_item


@router.delete("/{item_id}")
async def delete_inventory_item(item_id: str, db: Session = Depends(get_db)):
    """Delete an inventory item."""
    db_item = db.query(InventoryItem).filter(InventoryItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
    
    db.delete(db_item)
    db.commit()
    return {"message": "Inventory item deleted successfully"}
