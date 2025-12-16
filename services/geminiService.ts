import { GoogleGenAI, Type } from "@google/genai";
import { Expense, Insight, Outlet, Feedback } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in process.env");
    return null;
  }
  return new GoogleGenAI({ apiKey });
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
  context: { expenses: Expense[], outlets: Outlet[] }
): Promise<string> => {
  const ai = getClient();
  if (!ai) return "I'm sorry, I cannot connect to the AI service right now. Please check your API key.";

  const expensesSummary = context.expenses.slice(0, 50).map(e => 
    `- ${e.date}: $${e.amount} for ${e.category} (${e.description}) at Outlet ${e.outletId}`
  ).join('\n');

  const outletsSummary = context.outlets.map(o => 
    `- ${o.name}: Sales $${o.monthlySales}, Spend $${o.monthlySpend}, Status ${o.status}`
  ).join('\n');

  const systemPrompt = `
    You are CostIQ's expert restaurant business analyst. 
    You have access to the following real-time data:
    
    OUTLETS STATUS:
    ${outletsSummary}

    RECENT EXPENSES:
    ${expensesSummary}

    User Question: "${message}"

    Answer the user's question concisely and professionally. 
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