import os
import json
from typing import List, Dict, Any, Optional
from dotenv import load_dotenv

load_dotenv()

# Try to import google.generativeai
try:
    import google.generativeai as genai
    
    api_key = os.getenv("GEMINI_API_KEY")
    if api_key:
        genai.configure(api_key=api_key)
        AI_AVAILABLE = True
    else:
        AI_AVAILABLE = False
except ImportError:
    AI_AVAILABLE = False


async def analyze_document(base64_data: str, mime_type: str) -> Dict[str, Any]:
    """Analyze a document (receipt, invoice) using Gemini Vision."""
    if not AI_AVAILABLE:
        return {
            "vendor": "Sample Vendor",
            "date": "2024-01-15",
            "amount": 150.00,
            "tax": 12.00,
            "category": "Food Ingredients",
            "description": "AI analysis unavailable - mock data returned"
        }
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        prompt = """Analyze this document (receipt, invoice, or bill). Extract the following details into a JSON object:
        - vendor (string, name of the supplier)
        - date (YYYY-MM-DD string)
        - amount (number, total grand total)
        - tax (number, total tax amount)
        - category (string, infer from list: 'Food Ingredients', 'Beverages', 'Labor', 'Rent', 'Utilities', 'Maintenance', 'Marketing')
        - description (string, a short summary of items purchased)
        
        Return ONLY valid JSON, no markdown."""
        
        response = model.generate_content([
            {"mime_type": mime_type, "data": base64_data},
            prompt
        ])
        
        # Parse JSON from response
        text = response.text.strip()
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
        
        return json.loads(text)
    except Exception as e:
        print(f"Document analysis error: {e}")
        return {"error": str(e)}


async def generate_cost_insights(expenses: List[Dict]) -> List[Dict[str, Any]]:
    """Generate AI-powered insights from expense data."""
    if not AI_AVAILABLE:
        return [
            {
                "id": "mock-1",
                "type": "anomaly",
                "title": "Mid-week Labor Spike",
                "description": "Labor costs are 15% higher on Tuesdays than average.",
                "potential_saving": 250,
                "confidence": 88
            },
            {
                "id": "mock-2",
                "type": "revenue",
                "title": "High Margin Item Analysis",
                "description": "Your 'Signature Pasta' has excellent margins but low sales volume.",
                "metric": "Potential +$2k/mo",
                "confidence": 90
            },
            {
                "id": "mock-3",
                "type": "forecast",
                "title": "End of Month Projection",
                "description": "Based on current run rate, you are projected to come in 4% under budget.",
                "metric": "Under Budget",
                "confidence": 95
            }
        ]
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        summary = "\n".join([
            f"{e.get('date', 'N/A')}: {e.get('category', 'N/A')} - ${e.get('amount', 0)} ({e.get('description', 'N/A')})"
            for e in expenses[:30]
        ])
        
        prompt = f"""You are a restaurant financial intelligence AI.
        Analyze these expense entries:
        
        {summary}
        
        Generate 3-4 insights. Return as JSON array with objects containing:
        - id: string
        - type: 'anomaly' | 'saving' | 'forecast' | 'optimization' | 'revenue'
        - title: string (max 40 chars)
        - description: string
        - potential_saving: number or null
        - confidence: number (0-100)
        - metric: string or null
        
        Return ONLY valid JSON array."""
        
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
        
        return json.loads(text)
    except Exception as e:
        print(f"Insights generation error: {e}")
        return []


async def chat_with_business_ai(message: str, context: Dict) -> str:
    """Chat with the business AI assistant."""
    if not AI_AVAILABLE:
        return "I'm currently running in demo mode without AI capabilities. To enable full AI features, please add your GEMINI_API_KEY to the .env file."
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        # Build context summary
        expenses_summary = ""
        if context.get("expenses"):
            expenses_summary = "\n".join([
                f"- {e.get('date')}: ${e.get('amount')} for {e.get('category')}"
                for e in context["expenses"][:20]
            ])
        
        outlets_summary = ""
        if context.get("outlets"):
            outlets_summary = "\n".join([
                f"- {o.get('name')}: Sales ${o.get('monthly_sales', 0)}, Spend ${o.get('monthly_spend', 0)}"
                for o in context["outlets"]
            ])
        
        system_prompt = f"""You are CostIQ's expert restaurant business analyst.
        
        OUTLETS:
        {outlets_summary}
        
        RECENT EXPENSES:
        {expenses_summary}
        
        User Question: "{message}"
        
        Answer concisely and professionally. Focus on business success."""
        
        response = model.generate_content(system_prompt)
        return response.text
    except Exception as e:
        return f"I encountered an error: {str(e)}"


async def predict_inventory(inventory: List[Dict]) -> str:
    """Predict inventory needs."""
    if not AI_AVAILABLE:
        return """<b>Inventory Forecast (Demo Mode)</b><br>
        <ul>
            <li><b>Fresh Tuna Loin</b>: Low stock, recommend ordering 20kg</li>
            <li><b>Craft Beer Keg</b>: Running low, order 4 kegs before weekend</li>
            <li><b>Potatoes</b>: Adequate stock for 5 days</li>
        </ul>
        <em>Enable GEMINI_API_KEY for real AI predictions.</em>"""
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        inventory_summary = "\n".join([
            f"{i.get('name')}: {i.get('stock_level')} {i.get('unit')}"
            for i in inventory
        ])
        
        prompt = f"""You are a restaurant inventory expert. Based on these stock levels:
        {inventory_summary}
        
        Assume today is Friday. Identify 3 items at risk of running out within 48 hours.
        Suggest re-order quantities. Format as HTML with <b> tags for items."""
        
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"Error generating forecast: {str(e)}"


async def process_voice_log(transcript: str) -> Dict[str, Any]:
    """Process voice transcript and extract summary + tasks."""
    if not AI_AVAILABLE:
        return {
            "summary": transcript,
            "tasks": ["Review shift log manually", "AI features require GEMINI_API_KEY"]
        }
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        prompt = f"""A restaurant manager dictated this shift log: "{transcript}"
        
        1. Summarize the key events professionally (max 2 sentences).
        2. Extract actionable tasks.
        
        Return as JSON: {{"summary": "...", "tasks": ["task1", "task2"]}}
        Return ONLY valid JSON."""
        
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
        
        return json.loads(text)
    except Exception as e:
        return {"summary": transcript, "tasks": []}
