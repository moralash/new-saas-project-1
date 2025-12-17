from sqlalchemy import Column, String, Integer, Float, Boolean, ForeignKey, Text, Enum as SQLEnum, JSON
from sqlalchemy.orm import relationship
from database import Base
import enum


class OutletStatus(str, enum.Enum):
    ACTIVE = "active"
    WARNING = "warning"
    CRITICAL = "critical"


class ExpenseStatus(str, enum.Enum):
    PAID = "Paid"
    PENDING = "Pending"
    OVERDUE = "Overdue"


class PaymentMethod(str, enum.Enum):
    BANK_TRANSFER = "Bank Transfer"
    CREDIT_CARD = "Credit Card"
    CASH = "Cash"


class BillPaymentMethod(str, enum.Enum):
    CARD = "Card"
    CASH = "Cash"
    ONLINE = "Online"


class BillStatus(str, enum.Enum):
    PAID = "paid"
    PENDING = "pending"
    VOID = "void"


class EmployeeStatus(str, enum.Enum):
    ON_SHIFT = "On Shift"
    OFF_SHIFT = "Off Shift"
    ON_LEAVE = "On Leave"


class InsightType(str, enum.Enum):
    ANOMALY = "anomaly"
    SAVING = "saving"
    FORECAST = "forecast"
    OPTIMIZATION = "optimization"
    REVENUE = "revenue"


class FeedbackSource(str, enum.Enum):
    GOOGLE = "Google"
    YELP = "Yelp"
    DIRECT = "Direct"


class SupplierReliability(str, enum.Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"


class TeamMemberRole(str, enum.Enum):
    OWNER = "Owner"
    MANAGER = "Manager"
    ACCOUNTANT = "Accountant"


class TeamMemberStatus(str, enum.Enum):
    ACTIVE = "Active"
    PENDING = "Pending"


# User model for authentication
class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, default="Manager")
    name = Column(String)


class Outlet(Base):
    __tablename__ = "outlets"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    manager_name = Column(String, nullable=True)
    contact_phone = Column(String, nullable=True)
    health_score = Column(Integer, nullable=True)
    monthly_spend = Column(Float, default=0)
    monthly_sales = Column(Float, default=0)
    monthly_customers = Column(Integer, default=0)
    budget = Column(Float, default=0)
    status = Column(String, default="active")

    # Relationships
    expenses = relationship("Expense", back_populates="outlet")
    employees = relationship("Employee", back_populates="outlet")
    inventory_items = relationship("InventoryItem", back_populates="outlet")
    bills = relationship("Bill", back_populates="outlet")
    feedback = relationship("Feedback", back_populates="outlet")


class Supplier(Base):
    __tablename__ = "suppliers"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String)
    address = Column(String)
    phone = Column(String)
    email = Column(String)
    reliability = Column(String, default="Medium")

    # Relationships
    expenses = relationship("Expense", back_populates="supplier")
    inventory_items = relationship("InventoryItem", back_populates="supplier")


class ExpenseItem(Base):
    __tablename__ = "expense_items"

    id = Column(String, primary_key=True, index=True)
    expense_id = Column(String, ForeignKey("expenses.id"))
    name = Column(String, nullable=False)
    quantity = Column(Float, default=1)
    unit = Column(String)
    unit_price = Column(Float, default=0)
    total = Column(Float, default=0)

    expense = relationship("Expense", back_populates="items")


class Expense(Base):
    __tablename__ = "expenses"

    id = Column(String, primary_key=True, index=True)
    invoice_number = Column(String)
    date = Column(String, nullable=False)
    outlet_id = Column(String, ForeignKey("outlets.id"))
    category = Column(String)
    description = Column(String)
    amount = Column(Float, default=0)
    tax = Column(Float, default=0)
    supplier_id = Column(String, ForeignKey("suppliers.id"))
    vendor = Column(String)  # Denormalized for display
    status = Column(String, default="Pending")
    payment_method = Column(String, default="Bank Transfer")
    receipt_url = Column(String, nullable=True)

    # Relationships
    outlet = relationship("Outlet", back_populates="expenses")
    supplier = relationship("Supplier", back_populates="expenses")
    items = relationship("ExpenseItem", back_populates="expense", cascade="all, delete-orphan")


class BillItem(Base):
    __tablename__ = "bill_items"

    id = Column(Integer, primary_key=True, autoincrement=True)
    bill_id = Column(String, ForeignKey("bills.id"))
    name = Column(String, nullable=False)
    quantity = Column(Integer, default=1)
    price = Column(Float, default=0)

    bill = relationship("Bill", back_populates="items")


class Bill(Base):
    __tablename__ = "bills"

    id = Column(String, primary_key=True, index=True)
    bill_number = Column(String)
    date = Column(String, nullable=False)
    time = Column(String)
    outlet_id = Column(String, ForeignKey("outlets.id"))
    table_name = Column(String)  # 'table' is reserved in SQL
    subtotal = Column(Float, default=0)
    tax = Column(Float, default=0)
    total = Column(Float, default=0)
    status = Column(String, default="pending")
    payment_method = Column(String, default="Card")

    # Relationships
    outlet = relationship("Outlet", back_populates="bills")
    items = relationship("BillItem", back_populates="bill", cascade="all, delete-orphan")


class Employee(Base):
    __tablename__ = "employees"

    id = Column(String, primary_key=True, index=True)
    outlet_id = Column(String, ForeignKey("outlets.id"))
    name = Column(String, nullable=False)
    role = Column(String)
    status = Column(String, default="Off Shift")
    last_check_in = Column(String)
    attendance_rate = Column(Float, default=0)
    weekly_hours = Column(Float, default=0)

    outlet = relationship("Outlet", back_populates="employees")


class InventoryItem(Base):
    __tablename__ = "inventory_items"

    id = Column(String, primary_key=True, index=True)
    outlet_id = Column(String, ForeignKey("outlets.id"))
    name = Column(String, nullable=False)
    unit = Column(String)
    cost_per_unit = Column(Float, default=0)
    stock_level = Column(Float, default=0)
    supplier_id = Column(String, ForeignKey("suppliers.id"))
    min_level = Column(Float, nullable=True)
    category = Column(String, nullable=True)

    outlet = relationship("Outlet", back_populates="inventory_items")
    supplier = relationship("Supplier", back_populates="inventory_items")


class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(String, primary_key=True, index=True)
    outlet_id = Column(String, ForeignKey("outlets.id"))
    customer_name = Column(String)
    rating = Column(Integer)
    comment = Column(Text)
    date = Column(String)
    source = Column(String)

    outlet = relationship("Outlet", back_populates="feedback")


class Insight(Base):
    __tablename__ = "insights"

    id = Column(String, primary_key=True, index=True)
    type = Column(String)
    title = Column(String)
    description = Column(Text)
    potential_saving = Column(Float, nullable=True)
    confidence = Column(Integer, default=0)
    metric = Column(String, nullable=True)


class TeamMember(Base):
    __tablename__ = "team_members"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True)
    role = Column(String, default="Manager")
    status = Column(String, default="Pending")


class MenuItem(Base):
    __tablename__ = "menu_items"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    price = Column(Float, default=0)
    cost = Column(Float, default=0)
    category = Column(String)
    popularity = Column(Integer, default=0)
