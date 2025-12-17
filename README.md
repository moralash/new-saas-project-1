# CostIQ - AI-Powered Restaurant Business Tracker

CostIQ is an intelligent SaaS platform designed to help restaurant owners track expenses, manage inventory, forecast stock needs, and analyze business performance using AI.

## 🏗️ High-Level System Architecture

The application follows a modern decoupled architecture with a React frontend and a FastAPI backend.

```mermaid
graph TD
    Client[Client Browser]
    
    subgraph Frontend [React Frontend]
        UI[React UI Components]
        Store[Local State Management]
        API_Client[Axios API Client]
    end
    
    subgraph Backend [FastAPI Backend]
        API[FastAPI Router]
        Auth[JWT Auth Layer]
        Services[Business Logic Services]
        AIService[AI/Gemini Service]
    end
    
    subgraph Data [Data Layer]
        DB[(SQLite Database)]
        Gemini[Google Gemini AI]
    end

    Client -->|User Interaction| UI
    UI -->|State Updates| Store
    UI -->|Data Requests| API_Client
    API_Client -->|HTTP/REST| API
    
    API -->|Verify Token| Auth
    API -->|Process Request| Services
    
    Services -->|CRUD Operations| DB
    Services -->|Analyze Data| AIService
    AIService -->|Generate Insights| Gemini
```

## 🔄 Core Workflow

This diagram illustrates the primary data flow from user action to AI-driven insight.

```mermaid
sequenceDiagram
    participant User
    participant Frontend as React App
    participant Backend as FastAPI
    participant DB as SQLite
    participant AI as Gemini AI

    %% Authentication Flow
    User->>Frontend: Log In
    Frontend->>Backend: POST /auth/login
    Backend->>DB: Verify Credentials
    DB-->>Backend: User Valid
    Backend-->>Frontend: Return JWT Token

    %% Data Entry Flow
    User->>Frontend: Add Expense / Upload Receipt
    Frontend->>Backend: POST /expenses (w/ Token)
    Backend->>DB: Save Expense Record
    DB-->>Backend: Confirmed
    Backend-->>Frontend: Expense Saved

    %% AI Insight Flow
    User->>Frontend: Request Cost Analysis
    Frontend->>Backend: POST /ai/analyze-costs
    Backend->>DB: Fetch Recent Expenses
    DB-->>Backend: Return Expense Data
    Backend->>AI: Send Data for Analysis
    AI-->>Backend: Return Optimization Insights
    Backend-->>Frontend: Display Insights
```

## 🚀 Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS, Recharts, Lucide Icons, Vite
- **Backend:** FastAPI, Python 3, SQLAlchemy, Pydantic, Python-Jose (JWT)
- **Database:** SQLite (Development) / PostgreSQL (Production ready)
- **AI Integration:** Google Gemini Pro API

## 🛠️ Setup & Installation

### 1. Backend Setup
```bash
cd backend
python -m venv .venv
# Activate virtual environment
# Windows: .venv\Scripts\Activate
# Mac/Linux: source .venv/bin/activate
pip install -r requirements.txt
python seed_data.py # (Optional) Seed initial data
python -m uvicorn main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.
