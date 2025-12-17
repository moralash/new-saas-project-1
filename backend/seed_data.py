"""
Seed script to populate the database with initial mock data.
Run this script after creating the database to have demo data available.

Usage: python seed_data.py
"""

from database import SessionLocal, engine, Base
from models import (
    User, Outlet, Supplier, Expense, ExpenseItem, Employee, 
    InventoryItem, Bill, BillItem, Feedback, MenuItem, Insight
)
from auth_utils import get_password_hash

# Create all tables
Base.metadata.create_all(bind=engine)


def seed_database():
    db = SessionLocal()
    
    try:
        # Check if data already exists
        if db.query(Outlet).first():
            print("Database already seeded. Skipping.")
            return
        
        print("Seeding database...")
        
        # --- Users (with hashed passwords) ---
        users = [
            User(id="u1", email="owner@costiq.com", password_hash=get_password_hash("password"), role="Owner", name="Jane Owner"),
            User(id="u2", email="staff@costiq.com", password_hash=get_password_hash("password"), role="Manager", name="Mike Manager"),
        ]
        db.add_all(users)
        
        # --- Outlets ---
        outlets = [
            Outlet(id="1", name="Downtown Bistro", location="123 Main St, New York, NY", manager_name="Sarah Jenkins", contact_phone="(212) 555-0199", health_score=94, monthly_spend=45200, monthly_sales=68000, monthly_customers=1250, budget=50000, status="active"),
            Outlet(id="2", name="Westside Grill", location="456 West Ave, Chicago, IL", manager_name="Mike Ross", contact_phone="(312) 555-0244", health_score=78, monthly_spend=58100, monthly_sales=62000, monthly_customers=980, budget=55000, status="warning"),
            Outlet(id="3", name="Airport Express", location="Terminal 2, LAX, CA", manager_name="David Kim", contact_phone="(310) 555-0921", health_score=88, monthly_spend=32400, monthly_sales=51000, monthly_customers=2100, budget=40000, status="active"),
            Outlet(id="4", name="Northshore Cafe", location="789 Lake Dr, Seattle, WA", manager_name="Emily Blunt", contact_phone="(206) 555-4432", health_score=91, monthly_spend=18500, monthly_sales=29000, monthly_customers=3200, budget=22000, status="active"),
            Outlet(id="5", name="Harbor Seafood", location="10 Pier St, Boston, MA", manager_name="Tom Brady", contact_phone="(617) 555-1234", health_score=65, monthly_spend=42000, monthly_sales=38000, monthly_customers=850, budget=35000, status="critical"),
        ]
        db.add_all(outlets)
        
        # --- Suppliers ---
        suppliers = [
            Supplier(id="sup-1", name="Sysco Foods", category="Food Ingredients", address="1390 Enclave Pkwy, Houston, TX", phone="(281) 584-1390", email="orders@sysco.com", reliability="High"),
            Supplier(id="sup-2", name="City Distributors", category="Beverages", address="45 Industrial Way, Brooklyn, NY", phone="(718) 555-0199", email="sales@citydist.com", reliability="Medium"),
            Supplier(id="sup-3", name="CoolAir Inc.", category="Maintenance", address="88 Repair Lane, Queens, NY", phone="(718) 555-0122", email="service@coolair.com", reliability="High"),
            Supplier(id="sup-4", name="City Power", category="Utilities", address="PO Box 9000, New York, NY", phone="(800) 555-0100", email="billing@citypower.com", reliability="High"),
            Supplier(id="sup-5", name="Meta Ads", category="Marketing", address="1 Hacker Way, Menlo Park, CA", phone="N/A", email="ads@meta.com", reliability="High"),
            Supplier(id="sup-6", name="Internal Payroll", category="Labor", address="Internal", phone="N/A", email="hr@costiq.com", reliability="High"),
            Supplier(id="sup-7", name="Prime Properties", category="Rent", address="500 Wall St, New York, NY", phone="(212) 555-9988", email="leasing@prime.com", reliability="High"),
        ]
        db.add_all(suppliers)
        
        # --- Expenses (sample) ---
        expenses = [
            Expense(id="101", invoice_number="INV-8832", date="2023-10-25", outlet_id="1", category="Food Ingredients", description="Weekly Produce Restock", amount=1250.50, tax=85.50, supplier_id="sup-1", vendor="Sysco Foods", status="Paid", payment_method="Bank Transfer"),
            Expense(id="102", invoice_number="PAY-OCT-W4", date="2023-10-24", outlet_id="2", category="Labor", description="Staff Overtime Payment", amount=450.00, tax=0, supplier_id="sup-6", vendor="Internal Payroll", status="Paid", payment_method="Bank Transfer"),
            Expense(id="103", invoice_number="CD-9921", date="2023-10-24", outlet_id="2", category="Beverages", description="Restock Craft Beer", amount=890.20, tax=70.20, supplier_id="sup-2", vendor="City Distributors", status="Paid", payment_method="Credit Card"),
            Expense(id="104", invoice_number="SVC-2304", date="2023-10-23", outlet_id="1", category="Maintenance", description="HVAC Repair", amount=650.00, tax=50.00, supplier_id="sup-3", vendor="CoolAir Inc.", status="Paid", payment_method="Bank Transfer"),
            Expense(id="105", invoice_number="INV-9001", date="2023-10-22", outlet_id="3", category="Food Ingredients", description="Meat & Poultry", amount=2100.00, tax=0, supplier_id="sup-1", vendor="Sysco Foods", status="Pending", payment_method="Bank Transfer"),
        ]
        db.add_all(expenses)
        
        # --- Expense Items ---
        expense_items = [
            ExpenseItem(id="item-1", expense_id="101", name="Roma Tomatoes", quantity=50, unit="kg", unit_price=2.50, total=125.00),
            ExpenseItem(id="item-2", expense_id="101", name="Iceberg Lettuce", quantity=30, unit="box", unit_price=15.00, total=450.00),
            ExpenseItem(id="item-3", expense_id="101", name="Yellow Onions", quantity=100, unit="kg", unit_price=1.20, total=120.00),
        ]
        db.add_all(expense_items)
        
        # --- Employees ---
        employees = [
            Employee(id="e1", outlet_id="1", name="John Doe", role="Head Chef", status="On Shift", last_check_in="10:00 AM", attendance_rate=98, weekly_hours=42),
            Employee(id="e2", outlet_id="1", name="Jane Smith", role="Server", status="Off Shift", last_check_in="Yesterday 4:00 PM", attendance_rate=95, weekly_hours=30),
            Employee(id="e3", outlet_id="2", name="Robert Johnson", role="Manager", status="On Shift", last_check_in="09:00 AM", attendance_rate=100, weekly_hours=45),
            Employee(id="e4", outlet_id="2", name="Emily Davis", role="Bartender", status="On Leave", last_check_in="Mon 5:00 PM", attendance_rate=92, weekly_hours=28),
            Employee(id="e5", outlet_id="3", name="Michael Wilson", role="Line Cook", status="On Shift", last_check_in="11:00 AM", attendance_rate=88, weekly_hours=35),
        ]
        db.add_all(employees)
        
        # --- Inventory ---
        inventory = [
            InventoryItem(id="inv-1", outlet_id="1", name="Fresh Tuna Loin", unit="kg", cost_per_unit=25.00, stock_level=15, supplier_id="sup-1"),
            InventoryItem(id="inv-2", outlet_id="2", name="Craft Beer Keg", unit="keg", cost_per_unit=150.00, stock_level=4, supplier_id="sup-2"),
            InventoryItem(id="inv-3", outlet_id="1", name="Ribeye Steak", unit="kg", cost_per_unit=35.00, stock_level=20, supplier_id="sup-1"),
            InventoryItem(id="inv-4", outlet_id="1", name="Potatoes", unit="kg", cost_per_unit=2.00, stock_level=100, supplier_id="sup-1"),
            InventoryItem(id="inv-5", outlet_id="3", name="Chicken Breast", unit="kg", cost_per_unit=10.00, stock_level=40, supplier_id="sup-1"),
        ]
        db.add_all(inventory)
        
        # --- Bills ---
        bills = [
            Bill(id="b1", bill_number="INV-2024-001", date="2023-10-25", time="19:30", outlet_id="1", table_name="Table 4", subtotal=45.00, tax=3.60, total=48.60, status="paid", payment_method="Card"),
            Bill(id="b2", bill_number="INV-2024-002", date="2023-10-25", time="20:15", outlet_id="1", table_name="Table 7", subtotal=51.00, tax=4.08, total=55.08, status="paid", payment_method="Cash"),
            Bill(id="b3", bill_number="INV-2024-003", date="2023-10-25", time="20:45", outlet_id="2", table_name="Bar Seat 3", subtotal=33.00, tax=2.64, total=35.64, status="paid", payment_method="Card"),
        ]
        db.add_all(bills)
        
        # --- Bill Items ---
        bill_items = [
            BillItem(bill_id="b1", name="Spicy Tuna Roll", quantity=2, price=14.00),
            BillItem(bill_id="b1", name="Miso Soup", quantity=2, price=5.00),
            BillItem(bill_id="b2", name="Grilled Salmon", quantity=1, price=28.00),
            BillItem(bill_id="b3", name="Craft IPA", quantity=3, price=8.00),
        ]
        db.add_all(bill_items)
        
        # --- Feedback ---
        feedback = [
            Feedback(id="f1", outlet_id="1", customer_name="Alice Johnson", rating=5, comment="The spicy tuna roll was absolutely amazing!", date="2023-10-25", source="Google"),
            Feedback(id="f2", outlet_id="1", customer_name="Bob Smith", rating=3, comment="Food was good but the music was way too loud.", date="2023-10-24", source="Yelp"),
            Feedback(id="f3", outlet_id="2", customer_name="Charlie Davis", rating=2, comment="Wait time was 45 mins for a table. Disappointed.", date="2023-10-23", source="Direct"),
        ]
        db.add_all(feedback)
        
        # --- Menu Items ---
        menu_items = [
            MenuItem(id="menu-1", name="Spicy Tuna Roll", price=14.00, cost=4.50, category="Food", popularity=95),
            MenuItem(id="menu-2", name="Miso Soup", price=5.00, cost=1.20, category="Food", popularity=60),
            MenuItem(id="menu-3", name="Green Tea", price=3.50, cost=0.50, category="Beverage", popularity=40),
            MenuItem(id="menu-4", name="Grilled Salmon", price=28.00, cost=9.00, category="Food", popularity=80),
            MenuItem(id="menu-5", name="Craft IPA", price=8.00, cost=2.00, category="Beverage", popularity=90),
        ]
        db.add_all(menu_items)
        
        # --- Insights ---
        insights = [
            Insight(id="1", type="anomaly", title="Unusual Spend Detected", description="Food ingredient costs increased 21% at Westside Grill.", potential_saving=420, confidence=92),
            Insight(id="2", type="revenue", title="Top Performing Item", description="The Spicy Tuna Roll has the highest margin (72%).", metric="72% Margin", confidence=95),
        ]
        db.add_all(insights)
        
        db.commit()
        print("Database seeded successfully!")
        
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
