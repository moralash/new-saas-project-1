
import { GoogleGenAI, Type } from "@google/genai";
import { Expense, Insight, Outlet, Feedback, InventoryItem } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in process.env");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// Define Global Context Interface used by Chat
interface GlobalContext {
  expenses: Expense[];
  outlets: Outlet[];
  menu?: any[];
  inventory?: any[];
  staff?: any[];
}

export const getOutletMapData = async (query: string) => {
  const ai = getClient();
  if (!ai) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Find this specific place on Google Maps and provide the exact address and a very brief 1-sentence verification of its existence: ${query}`,
      config: {
        tools: [{ googleMaps: {} }],
      },
    });
    
    // Extract grounding metadata
    const grounding = response.candidates?.[0]?.groundingMetadata;
    
    return {
      text: response.text,
      grounding: grounding
    };
  } catch (error) {
    console.error(error);
    return null;
  }
};

// --- FEATURE 1: SMART DOCUMENT PARSER (Images & PDFs) ---
export const analyzeDocument = async (base64Data: string, mimeType: string): Promise<Partial<Expense> | null> => {
  const ai = getClient();
  if (!ai) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: mimeType, data: base64Data } },
          { text: `Analyze this document (receipt, invoice, or bill). Extract the following details into a JSON object:
            - vendor (string, name of the supplier)
            - date (YYYY-MM-DD string)
            - amount (number, total grand total)
            - tax (number, total tax amount)
            - category (string, infer from list: 'Food Ingredients', 'Beverages', 'Labor', 'Rent', 'Utilities', 'Maintenance', 'Marketing')
            - description (string, a short summary of items purchased)
            
            If a field is missing, use null.` 
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vendor: { type: Type.STRING },
            date: { type: Type.STRING },
            amount: { type: Type.NUMBER },
            tax: { type: Type.NUMBER },
            category: { type: Type.STRING },
            description: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    console.error("Document Analysis Error:", error);
    return null;
  }
};

// Kept for backward compatibility if needed, redirects to new function
export const parseReceiptImage = async (base64Image: string): Promise<Partial<Expense> | null> => {
    return analyzeDocument(base64Image, 'image/jpeg');
};

// --- FEATURE 2: INVENTORY PREDICTION ---
export const predictInventory = async (inventory: InventoryItem[]): Promise<string> => {
  const ai = getClient();
  if (!ai) return "AI Forecasting unavailable.";

  const inventorySummary = inventory.map(i => `${i.name}: ${i.stockLevel} ${i.unit}`).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        You are a restaurant inventory expert. Based on these current stock levels and typical restaurant usage patterns:
        ${inventorySummary}

        Assume today is Friday. 
        Identify 3 items that are at risk of running out within 48 hours. 
        Suggest a re-order quantity for each.
        Format the output as a simple HTML list with <b> tags for item names.
      `
    });
    return response.text || "No forecast available.";
  } catch (error) {
    return "Error generating forecast.";
  }
};

// --- FEATURE 3: VOICE LOG PROCESSING ---
export const processVoiceLog = async (transcript: string): Promise<{summary: string, tasks: string[]}> => {
  const ai = getClient();
  if (!ai) return { summary: transcript, tasks: [] };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        A restaurant manager just dictated this shift log: "${transcript}".
        
        1. Summarize the key events in professional language (max 2 sentences).
        2. Extract any actionable tasks (e.g. "Fix dishwasher", "Call supplier").
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });
    
    if (response.text) return JSON.parse(response.text);
    return { summary: transcript, tasks: [] };
  } catch (error) {
    return { summary: transcript, tasks: [] };
  }
};

export const generateCostInsights = async (expenses: Expense[]): Promise<Insight[]> => {
  const ai = getClient();
  if (!ai) {
    console.warn("No API key, returning mock insights");
    return [
      {
        id: 'mock-1',
        type: 'anomaly',
        title: 'Mid-week Labor Spike',
        description: 'Labor costs are 15% higher on Tuesdays than average. Consider adjusting shift schedules.',
        potentialSaving: 250,
        confidence: 88
      },
      {
        id: 'mock-2',
        type: 'revenue',
        title: 'High Margin Item Analysis',
        description: 'Your "Signature Pasta" has excellent margins but low sales volume. Consider a promotion.',
        metric: 'Potential +$2k/mo',
        confidence: 90
      },
      {
        id: 'mock-3',
        type: 'forecast',
        title: 'End of Month Projection',
        description: 'Based on current run rate, you are projected to come in 4% under budget.',
        metric: 'Under Budget',
        confidence: 95
      }
    ];
  }

  // Summarize expense data
  const summary = expenses.slice(0, 30).map(e => `${e.date}: ${e.category} - $${e.amount} (${e.description})`).join('\n');
  
  // Inject mock sales context since we don't have real sales records in the Expenses array
  const mockSalesContext = `
    Additional Business Context (Sales Data):
    - Weekly Sales Average: $15,000
    - Top Selling Item: Spicy Tuna Roll ($14) - 400 units sold
    - Low Selling High Margin Item: Truffle Fries ($9) - 85% Margin
    - Traffic Pattern: Heavy weekend dinners, slow Tuesday lunch.
  `;

  const prompt = `
    You are a restaurant financial intelligence AI.
    Analyze the following recent expense entries and business context for a restaurant group:
    
    EXPENSES:
    ${summary}

    ${mockSalesContext}

    Identify 4 key insights. One MUST be about forecasting, one about successful menu items (revenue), and others about cost savings or anomalies.
    
    Return the response as a valid JSON array of objects.
    Each object should have:
    - id: string (unique)
    - type: one of 'anomaly', 'saving', 'forecast', 'optimization', 'revenue'
    - title: short string (max 40 chars)
    - description: string (clear, actionable advice)
    - potentialSaving: number (estimate in USD, 0 if not applicable)
    - confidence: number (0-100)
    - metric: string (optional short text like "+15% Sales" or "Under Budget")
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              potentialSaving: { type: Type.NUMBER },
              confidence: { type: Type.NUMBER },
              metric: { type: Type.STRING },
            },
            required: ['id', 'type', 'title', 'description', 'confidence']
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as Insight[];

  } catch (error) {
    console.error("Error generating insights:", error);
    throw error;
  }
};

export const generateFeedbackSummary = async (feedbacks: Feedback[]): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Unable to generate summary. Please check API Key.";

  const textData = feedbacks.map(f => `Rating: ${f.rating}/5, Comment: "${f.comment}"`).join('\n');

  const prompt = `
    Analyze these restaurant customer reviews:
    ${textData}

    Provide a concise summary (max 100 words) identifying the main compliments and the main complaints. 
    Format it as HTML with <b> tags for key points.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No summary available.";
  } catch (error) {
    console.error(error);
    return "Error analyzing feedback.";
  }
};

export const chatWithBusinessAI = async (
  message: string, 
  context: GlobalContext
): Promise<string> => {
  const ai = getClient();
  if (!ai) return "I'm sorry, I cannot connect to the AI service right now. Please check your API key.";

  const expensesSummary = context.expenses.slice(0, 30).map(e => 
    `- ${e.date}: $${e.amount} for ${e.category} (${e.description}) at Outlet ${e.outletId}`
  ).join('\n');

  const outletsSummary = context.outlets.map(o => 
    `- ${o.name} (ID: ${o.id}): Monthly Sales $${o.monthlySales}, Spend $${o.monthlySpend}`
  ).join('\n');

  // New Context Ingestion
  const menuSummary = context.menu ? context.menu.slice(0, 10).map(m => `- ${m.name}: Price $${m.price}, Cost $${m.cost}, Popularity ${m.popularity}`).join('\n') : '';
  const inventorySummary = context.inventory ? context.inventory.slice(0, 10).map(i => `- ${i.name}: ${i.stockLevel} ${i.unit} in stock`).join('\n') : '';
  const staffSummary = context.staff ? context.staff.slice(0, 5).map(s => `- ${s.name}: ${s.status}, ${s.weeklyHours}h`).join('\n') : '';

  const systemPrompt = `
    You are CostIQ's expert restaurant business analyst. 
    You have access to the following interconnected data sets for this restaurant group:
    
    OUTLETS OVERVIEW:
    ${outletsSummary}

    RECENT EXPENSES (Sample):
    ${expensesSummary}

    MENU ITEMS (Sample):
    ${menuSummary}

    INVENTORY SNAPSHOT (Sample):
    ${inventorySummary}

    STAFF SNAPSHOT (Sample):
    ${staffSummary}

    User Question: "${message}"

    Answer the user's question concisely and professionally. 
    You can cross-reference data (e.g., matching low inventory to recent expense needs, or high staff hours to sales).
    If they ask about profit, calculate Sales - Spend. 
    If they ask for advice, provide specific recommendations based on the data.
    Keep the tone helpful, encouraging, and focused on business success.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: systemPrompt,
    });
    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Chat error:", error);
    return "I encountered an error while analyzing your request.";
  }
};
