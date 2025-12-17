from pydantic import BaseModel
from typing import Optional, List
from enum import Enum


# --- Enums ---
class OutletStatus(str, Enum):
    active = "active"
    warning = "warning"
    critical = "critical"


class ExpenseStatus(str, Enum):
    Paid = "Paid"
    Pending = "Pending"
    Overdue = "Overdue"


class PaymentMethod(str, Enum):
    BankTransfer = "Bank Transfer"
    CreditCard = "Credit Card"
    Cash = "Cash"


class BillPaymentMethod(str, Enum):
    Card = "Card"
    Cash = "Cash"
    Online = "Online"


class BillStatus(str, Enum):
    paid = "paid"
    pending = "pending"
    void = "void"


class EmployeeStatus(str, Enum):
    OnShift = "On Shift"
    OffShift = "Off Shift"
    OnLeave = "On Leave"


class InsightType(str, Enum):
    anomaly = "anomaly"
    saving = "saving"
    forecast = "forecast"
    optimization = "optimization"
    revenue = "revenue"


class FeedbackSource(str, Enum):
    Google = "Google"
    Yelp = "Yelp"
    Direct = "Direct"


# --- Auth Schemas ---
class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    success: bool
    role: str
    message: str


# --- Outlet Schemas ---
class OutletBase(BaseModel):
    name: str
    location: str
    manager_name: Optional[str] = None
    contact_phone: Optional[str] = None
    health_score: Optional[int] = None
    monthly_spend: float = 0
    monthly_sales: float = 0
    monthly_customers: int = 0
    budget: float = 0
    status: str = "active"


class OutletCreate(OutletBase):
    pass


class OutletUpdate(BaseModel):
    name: Optional[str] = None
    location: Optional[str] = None
    manager_name: Optional[str] = None
    contact_phone: Optional[str] = None
    health_score: Optional[int] = None
    monthly_spend: Optional[float] = None
    monthly_sales: Optional[float] = None
    monthly_customers: Optional[int] = None
    budget: Optional[float] = None
    status: Optional[str] = None


class OutletResponse(OutletBase):
    id: str

    class Config:
        from_attributes = True


# --- Expense Item Schemas ---
class ExpenseItemBase(BaseModel):
    name: str
    quantity: float = 1
    unit: str = ""
    unit_price: float = 0
    total: float = 0


class ExpenseItemCreate(ExpenseItemBase):
    pass


class ExpenseItemResponse(ExpenseItemBase):
    id: str

    class Config:
        from_attributes = True


# --- Expense Schemas ---
class ExpenseBase(BaseModel):
    invoice_number: Optional[str] = None
    date: str
    outlet_id: str
    category: Optional[str] = None
    description: Optional[str] = None
    amount: float = 0
    tax: float = 0
    supplier_id: Optional[str] = None
    vendor: Optional[str] = None
    status: str = "Pending"
    payment_method: str = "Bank Transfer"
    receipt_url: Optional[str] = None


class ExpenseCreate(ExpenseBase):
    items: List[ExpenseItemCreate] = []


class ExpenseUpdate(BaseModel):
    invoice_number: Optional[str] = None
    date: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    amount: Optional[float] = None
    tax: Optional[float] = None
    vendor: Optional[str] = None
    status: Optional[str] = None
    payment_method: Optional[str] = None
    receipt_url: Optional[str] = None


class ExpenseResponse(ExpenseBase):
    id: str
    items: List[ExpenseItemResponse] = []

    class Config:
        from_attributes = True


# --- Supplier Schemas ---
class SupplierBase(BaseModel):
    name: str
    category: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    reliability: str = "Medium"


class SupplierCreate(SupplierBase):
    pass


class SupplierResponse(SupplierBase):
    id: str

    class Config:
        from_attributes = True


# --- Employee Schemas ---
class EmployeeBase(BaseModel):
    outlet_id: str
    name: str
    role: Optional[str] = None
    status: str = "Off Shift"
    last_check_in: Optional[str] = None
    attendance_rate: float = 0
    weekly_hours: float = 0


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    status: Optional[str] = None
    last_check_in: Optional[str] = None
    attendance_rate: Optional[float] = None
    weekly_hours: Optional[float] = None


class EmployeeResponse(EmployeeBase):
    id: str

    class Config:
        from_attributes = True


# --- Inventory Schemas ---
class InventoryItemBase(BaseModel):
    outlet_id: str
    name: str
    unit: Optional[str] = None
    cost_per_unit: float = 0
    stock_level: float = 0
    supplier_id: Optional[str] = None
    min_level: Optional[float] = None
    category: Optional[str] = None


class InventoryItemCreate(InventoryItemBase):
    pass


class InventoryItemUpdate(BaseModel):
    name: Optional[str] = None
    unit: Optional[str] = None
    cost_per_unit: Optional[float] = None
    stock_level: Optional[float] = None
    min_level: Optional[float] = None
    category: Optional[str] = None


class InventoryItemResponse(InventoryItemBase):
    id: str

    class Config:
        from_attributes = True


# --- Bill Schemas ---
class BillItemBase(BaseModel):
    name: str
    quantity: int = 1
    price: float = 0


class BillItemResponse(BillItemBase):
    id: int

    class Config:
        from_attributes = True


class BillBase(BaseModel):
    bill_number: Optional[str] = None
    date: str
    time: Optional[str] = None
    outlet_id: str
    table_name: Optional[str] = None
    subtotal: float = 0
    tax: float = 0
    total: float = 0
    status: str = "pending"
    payment_method: str = "Card"


class BillCreate(BillBase):
    items: List[BillItemBase] = []


class BillResponse(BillBase):
    id: str
    items: List[BillItemResponse] = []

    class Config:
        from_attributes = True


# --- Feedback Schemas ---
class FeedbackBase(BaseModel):
    outlet_id: str
    customer_name: Optional[str] = None
    rating: int
    comment: Optional[str] = None
    date: str
    source: str = "Direct"


class FeedbackCreate(FeedbackBase):
    pass


class FeedbackResponse(FeedbackBase):
    id: str

    class Config:
        from_attributes = True


# --- Insight Schemas ---
class InsightBase(BaseModel):
    type: str
    title: str
    description: str
    potential_saving: Optional[float] = None
    confidence: int = 0
    metric: Optional[str] = None


class InsightCreate(InsightBase):
    pass


class InsightResponse(InsightBase):
    id: str

    class Config:
        from_attributes = True


# --- Menu Item Schemas ---
class MenuItemBase(BaseModel):
    name: str
    price: float = 0
    cost: float = 0
    category: Optional[str] = None
    popularity: int = 0


class MenuItemCreate(MenuItemBase):
    pass


class MenuItemResponse(MenuItemBase):
    id: str

    class Config:
        from_attributes = True


# --- AI Request/Response Schemas ---
class ChatRequest(BaseModel):
    message: str
    context: dict = {}


class ChatResponse(BaseModel):
    response: str


class InsightsRequest(BaseModel):
    expenses: List[dict]


class InventoryPredictionRequest(BaseModel):
    inventory: List[dict]


class InventoryPredictionResponse(BaseModel):
    prediction: str


class VoiceLogRequest(BaseModel):
    transcript: str


class VoiceLogResponse(BaseModel):
    summary: str
    tasks: List[str]
