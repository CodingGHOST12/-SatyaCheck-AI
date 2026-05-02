"""
Hindi Fake News Detection System - Backend
FastAPI Server
"""

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import asyncio
import logging

load_dotenv()

from model_utils import detector
from news_api import get_news_context

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Hindi Fake News Detection API",
    description="AI-powered fake news detection for Hindi news",
    version="1.0.0"
)

# Configure CORS to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (change to specific domain in production)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class AnalysisRequest(BaseModel):
    """Request model for news analysis"""
    headline: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "headline": "भारत में नई शिक्षा नीति घोषित की गई"
            }
        }


class ModelScore(BaseModel):
    """Individual model score"""
    name: str
    score: float
    description: str


class AnalysisResponse(BaseModel):
    """Response model for analysis results"""
    models: List[ModelScore]
    average_score: float
    final_result: str
    confidence: float
    explanation: str
    summary: str
    sources: List[Dict] = []


# Routes

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Hindi Fake News Detection System",
        "status": "online",
        "version": "1.0.0",
        "endpoints": {
            "analyze": "POST /analyze",
            "health": "GET /health"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Fake News Detection API",
        "ready": True
    }


@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_headline(request: AnalysisRequest):
    """
    Analyze a news headline for authenticity
    
    Args:
        request: AnalysisRequest with headline text
        
    Returns:
        AnalysisResponse with model scores and final verdict
    """
    try:
        # Validate input
        if not request.headline or len(request.headline.strip()) == 0:
            raise HTTPException(status_code=400, detail="Headline cannot be empty")
        
        if len(request.headline) > 500:
            raise HTTPException(status_code=400, detail="Headline too long (max 500 characters)")
        
        logger.info(f"Analyzing headline: {request.headline[:50]}...")
        
        # Get news context from API and fetch related sources
        try:
            sources_context, source_articles = await get_news_context(request.headline)
        except Exception as e:
            logger.warning(f"Could not fetch news context: {str(e)}")
            sources_context = ""
            source_articles = []

        # Analyze using all models
        analysis_result = await detector.analyze_headline(
            request.headline,
            sources_context
        )

        # Use real sources if available, otherwise empty list
        sources_data = source_articles if source_articles else []

        # Create response
        response = AnalysisResponse(
            models=[
                ModelScore(
                    name=model["name"],
                    score=model["score"],
                    description=model["description"]
                )
                for model in analysis_result["models"]
            ],
            average_score=analysis_result["average_score"],
            final_result=analysis_result["final_result"],
            confidence=analysis_result["confidence"],
            explanation=analysis_result.get("summary", ""),
            summary=analysis_result.get("summary", ""),
            sources=sources_data
        )
        
        logger.info(f"Analysis complete. Result: {analysis_result['final_result']}")
        return response
        
    except HTTPException as e:
        raise e
    except Exception as e:
        logger.error(f"Error analyzing headline: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


@app.post("/batch-analyze")
async def batch_analyze(headlines: List[str]):
    """
    Analyze multiple headlines at once
    
    Args:
        headlines: List of headlines to analyze
        
    Returns:
        List of analysis results
    """
    try:
        if not headlines or len(headlines) == 0:
            raise HTTPException(status_code=400, detail="No headlines provided")
        
        if len(headlines) > 10:
            raise HTTPException(status_code=400, detail="Maximum 10 headlines per batch")
        
        logger.info(f"Batch analyzing {len(headlines)} headlines")
        
        # Analyze all headlines concurrently
        tasks = [
            detector.analyze_headline(headline, "")
            for headline in headlines
        ]
        
        results = await asyncio.gather(*tasks)
        
        return {
            "total": len(headlines),
            "results": results
        }
        
    except HTTPException as e:
        raise e
    except Exception as e:
        logger.error(f"Error in batch analysis: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


# Error Handlers

@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """Global exception handler"""
    logger.error(f"Unhandled exception: {str(exc)}")
    return {
        "status": "error",
        "message": "An unexpected error occurred",
        "detail": str(exc)
    }


if __name__ == "__main__":
    import uvicorn
    
    # Run server
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
