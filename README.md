
# CostIQ - AI Restaurant Intelligence 🥗📊

![React](https://img.shields.io/badge/React-19-blue?logo=react&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript&style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss&style=for-the-badge)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-2.5%20Flash-8e75b2?logo=google&style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

> **A modern, AI-powered SaaS operating system for multi-outlet restaurant management, expense tracking, and cost intelligence.**

---

## 🔐 Demo Credentials

Use the following credentials to access the application in different roles:

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Owner (Admin)** | `owner@costiq.com` | `password` | **Full Access**: Settings, Financial Reports, All Outlets, User Management. |
| **Manager (Staff)** | `staff@costiq.com` | `password` | **Restricted Access**: Operations, Inventory, Shift Logs. (No Settings). |

---

## 🚀 Live Demo

<!-- Replace this link with your deployed application URL -->
[**View Live Demo**](https://costiq-demo.vercel.app)

---

## 📸 Dashboard Preview

<div align="center">
  <img src="https://placehold.co/1200x600/1e293b/ffffff?text=CostIQ+Dashboard+Overview" alt="CostIQ Dashboard" width="100%" style="border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
</div>

---

## ✨ Features & Capabilities

CostIQ transforms raw financial data into actionable insights using Google's **Gemini 2.5 Flash** model.

### 🧠 AI-Powered Intelligence
*   **Context-Aware Chat Assistant**: A floating, glassmorphic chatbot that knows your specific business context (Expenses, Menu, Staff) and answers operational questions in real-time.
*   **Smart Document Parser**: Upload receipts, invoices, or bills (PDF, JPEG, PNG). The AI automatically extracts vendors, dates, line items, and tax information.
*   **Voice-to-Action Logs**: Managers can dictate shift notes. The AI transcribes the audio, summarizes the shift, and extracts actionable to-do lists.
*   **Auto-Anomaly Detection**: Automatically flags unusual price spikes in ingredients or labor costs compared to historical averages.
*   **Inventory Forecasting**: Predicts stock run-outs based on consumption patterns and suggests re-order quantities.

### 📊 Comprehensive Operations
*   **Menu Engineering Matrix**: Visual scatter plot analysis identifying "Stars", "Plowhorses", "Puzzles", and "Dogs" to optimize profitability.
*   **Multi-Outlet Management**: Centralized leaderboard to compare health scores, revenue, and efficiency across unlimited locations.
*   **Staff & HR**: Visual shift scheduling, attendance tracking, and performance metrics.
*   **Financial Reports**: Real-time P&L analysis, breakdown by category, and operating leverage insights.

### 📂 Data Management
*   **Universal Import**: Bulk import expenses and outlet data via CSV.
*   **Smart Export**: Export reports, lists, and analytics to **CSV**, **PDF**, or formatted **Word Docs** for presentation.
*   **Receipt Archives**: Digital storage for financial compliance with visual previews.

---

## 🛠 Tech Stack & Tools

### Core Architecture
*   **Frontend Library**: React 19 (Hooks, Context API)
*   **Language**: TypeScript 5.0 (Strict typing)
*   **Build Tool**: Vite (implied via ESM structure)

### UI & UX
*   **Styling**: Tailwind CSS 3.4 (Utility-first)
*   **Design System**: Custom "Magical" theme engine (Light, Grey/Stone, Ocean/Dark modes).
*   **Icons**: Lucide React.
*   **Data Visualization**: Recharts (Composed charts, Scatter plots, Radial bars).

### Artificial Intelligence
*   **Model**: Google Gemini 2.5 Flash.
*   **SDK**: `@google/genai`.
*   **Features**: Multimodal input (Text, Images, Audio/Voice), Structured JSON output, Reasoning.

### Data Handling
*   **File Processing**: Native `FileReader` API for CSV/Image parsing.
*   **State Management**: React `useState` / `useMemo` (Local state architecture simulating a backend).

---

## 🔄 Project Workflow

1.  **Data Ingestion**:
    *   **Manual**: Users enter data via forms (Add Expense, Add Employee).
    *   **Bulk**: Users upload CSV files which are parsed client-side and mapped to internal types.
    *   **AI Vision**: Users upload images/PDFs. Gemini Vision analyzes the visual data and returns structured JSON.
    *   **Voice**: Users speak into the dashboard. Web Speech API captures audio, Gemini summarizes context.

2.  **Processing & State**:
    *   Data is normalized into TypeScript interfaces (`Expense`, `Outlet`, `Insight`).
    *   Global state is updated, triggering re-renders of charts and tables.

3.  **Analysis**:
    *   **Local**: Math helpers calculate totals, margins, and trends.
    *   **Remote**: High-level queries ("What are my insights?") are sent to Gemini with context payloads.

4.  **Presentation**:
    *   Data is rendered into interactive charts (Recharts) and data grids.
    *   Insights are presented as natural language cards.
    *   Export engines generate downloadable files (CSV/DOC/PDF) on demand.

---

## 📐 End-to-End Architecture

```mermaid
graph TD
    User[User / Manager]
    
    subgraph "Frontend Layer (React 19)"
        UI[User Interface]
        State[App State / Context]
        Router[Navigation Router]
    end

    subgraph "Input Modules"
        CSV[CSV Parser]
        Img[Image/PDF Handler]
        Voice[Voice Recorder]
        Form[Manual Forms]
    end

    subgraph "AI Layer (Google Gemini)"
        GeminiFlash[Gemini 2.5 Flash]
    end

    subgraph "Output Modules"
        Charts[Recharts Visualization]
        Export[Export Engine (PDF/DOC/CSV)]
        ChatUI[Chat Assistant]
    end

    User --> UI
    UI --> Router
    
    %% Input Flows
    UI -- "Upload File" --> CSV
    UI -- "Upload Receipt" --> Img
    UI -- "Speak Log" --> Voice
    UI -- "Type Data" --> Form

    %% Processing
    CSV --> State
    Form --> State
    
    Img -- "Base64 Image" --> GeminiFlash
    Voice -- "Transcript" --> GeminiFlash
    
    GeminiFlash -- "Structured JSON" --> State
    GeminiFlash -- "Analysis/Summary" --> State

    %% State to Output
    State --> Charts
    State --> Export
    State --> ChatUI
    
    %% Chat Flow
    ChatUI -- "Context + Query" --> GeminiFlash
    GeminiFlash -- "Answer" --> ChatUI
```

---

## ⚡ Getting Started

### Prerequisites

*   Node.js (v18+)
*   Google Gemini API Key

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/costiq.git
    cd costiq
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    API_KEY=your_gemini_api_key_here
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
