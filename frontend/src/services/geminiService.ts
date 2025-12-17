/**
 * Gemini Service - Now uses backend API for AI calls
 * AI processing is handled by the FastAPI backend
 */

import { Expense, Insight, Outlet, Feedback, InventoryItem } from '../types/index';
import * as api from './api';

// Define Global Context Interface used by Chat
interface GlobalContext {
  expenses: Expense[];
  outlets: Outlet[];
  menu?: any[];
  inventory?: any[];
  staff?: any[];
}

// --- DOCUMENT ANALYSIS ---
export const analyzeDocument = async (base64Data: string, mimeType: string): Promise<Partial<Expense> | null> => {
  try {
    // Create a blob from base64 and convert to file for API
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeType });
    const file = new File([blob], 'document', { type: mimeType });

    return await api.analyzeDocument(file);
  } catch (error) {
    console.error("Document Analysis Error:", error);
    return null;
  }
};

// Backward compatibility
export const parseReceiptImage = async (base64Image: string): Promise<Partial<Expense> | null> => {
  return analyzeDocument(base64Image, 'image/jpeg');
};

// --- INVENTORY PREDICTION ---
export const predictInventory = async (inventory: InventoryItem[]): Promise<string> => {
  try {
    return await api.predictInventory(inventory);
  } catch (error) {
    console.error("Inventory prediction error:", error);
    return "AI Forecasting unavailable.";
  }
};

// --- VOICE LOG PROCESSING ---
export const processVoiceLog = async (transcript: string): Promise<{ summary: string, tasks: string[] }> => {
  try {
    return await api.processVoiceLog(transcript);
  } catch (error) {
    console.error("Voice processing error:", error);
    return { summary: transcript, tasks: [] };
  }
};

// --- COST INSIGHTS ---
export const generateCostInsights = async (expenses: Expense[]): Promise<Insight[]> => {
  try {
    return await api.getInsights(expenses);
  } catch (error) {
    console.error("Error generating insights:", error);
    // Return mock insights as fallback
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
};

// --- FEEDBACK SUMMARY ---
export const generateFeedbackSummary = async (feedbacks: Feedback[]): Promise<string> => {
  // For now, generate a basic summary locally
  // Could be moved to backend API if needed
  const avgRating = feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length;
  const positive = feedbacks.filter(f => f.rating >= 4).length;
  const negative = feedbacks.filter(f => f.rating <= 2).length;

  return `
    <b>Summary:</b> ${feedbacks.length} reviews analyzed.<br/>
    <b>Average Rating:</b> ${avgRating.toFixed(1)}/5<br/>
    <b>Positive reviews:</b> ${positive} | <b>Negative:</b> ${negative}<br/>
    <em>For detailed AI analysis, ensure backend is running.</em>
  `;
};

// --- CHAT WITH AI ---
export const chatWithBusinessAI = async (
  message: string,
  context: GlobalContext
): Promise<string> => {
  try {
    return await api.chatWithAI(message, context);
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm sorry, I cannot connect to the AI service right now. Please ensure the backend is running.";
  }
};

// --- MAP DATA (stub) ---
export const getOutletMapData = async (query: string) => {
  // This would need Google Maps API integration on the backend
  return {
    text: `Location search for: ${query}`,
    grounding: null
  };
};
