from fastapi import APIRouter, UploadFile, File
from schemas import (
    ChatRequest, ChatResponse, 
    InsightsRequest, InsightResponse,
    InventoryPredictionRequest, InventoryPredictionResponse,
    VoiceLogRequest, VoiceLogResponse
)
from services.ai_service import (
    analyze_document,
    generate_cost_insights,
    chat_with_business_ai,
    predict_inventory,
    process_voice_log
)
from typing import List
import base64

router = APIRouter()


@router.post("/analyze-document")
async def analyze_document_endpoint(file: UploadFile = File(...)):
    """Analyze uploaded document (receipt, invoice) using Gemini Vision."""
    contents = await file.read()
    base64_data = base64.b64encode(contents).decode("utf-8")
    mime_type = file.content_type or "image/jpeg"
    
    result = await analyze_document(base64_data, mime_type)
    return result


@router.post("/insights", response_model=List[InsightResponse])
async def get_insights(request: InsightsRequest):
    """Generate AI-powered cost insights from expenses."""
    insights = await generate_cost_insights(request.expenses)
    return insights


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Chat with the business AI assistant."""
    response = await chat_with_business_ai(request.message, request.context)
    return ChatResponse(response=response)


@router.post("/predict-inventory", response_model=InventoryPredictionResponse)
async def predict_inventory_endpoint(request: InventoryPredictionRequest):
    """Predict inventory needs based on current stock."""
    prediction = await predict_inventory(request.inventory)
    return InventoryPredictionResponse(prediction=prediction)


@router.post("/process-voice", response_model=VoiceLogResponse)
async def process_voice_endpoint(request: VoiceLogRequest):
    """Process voice transcript and extract summary + tasks."""
    result = await process_voice_log(request.transcript)
    return VoiceLogResponse(summary=result["summary"], tasks=result["tasks"])
