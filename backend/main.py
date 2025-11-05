"""
AITutor Backend - FastAPI Application
Main entry point for the AI Learning Companion backend.
"""

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, List, Optional
import uvicorn
import os
from datetime import datetime

# Initialize FastAPI app
app = FastAPI(
    title="AITutor Backend",
    description="AI Learning Companion - Personalized Study Assistant",
    version="0.1.0"
)

# Add CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class QueryRequest(BaseModel):
    query: str
    top_k: Optional[int] = 5
    difficulty: Optional[str] = "beginner"

class EmbedRequest(BaseModel):
    text: str
    subject: Optional[str] = None

class HealthResponse(BaseModel):
    status: str
    timestamp: str
    version: str

class QueryResponse(BaseModel):
    answer: str
    sources: List[str]
    confidence: float

# Routes

@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    """
    Health check endpoint - verifies the API is running.
    This is essential for monitoring and deployment verification.
    """
    return HealthResponse(
        status="healthy",
        timestamp=datetime.now().isoformat(),
        version="0.1.0"
    )

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...)):
    """
    Upload text documents for embedding and indexing.
    Currently a stub - will be implemented in Phase 2.
    """
    if not file.filename.endswith(('.txt', '.pdf', '.md')):
        raise HTTPException(status_code=400, detail="Unsupported file type")
    
    # Stub implementation
    return {
        "message": f"Document '{file.filename}' uploaded successfully",
        "filename": file.filename,
        "size": file.size,
        "status": "pending_embedding"
    }

@app.post("/api/embed")
async def embed_text(request: EmbedRequest):
    """
    Convert text to vector embeddings for similarity search.
    Stub implementation - will use Groq/OpenAI embeddings in Phase 2.
    """
    return {
        "message": "Text embedded successfully",
        "text_length": len(request.text),
        "subject": request.subject,
        "embedding_id": "stub_embedding_123",
        "status": "embedded"
    }

@app.post("/api/query", response_model=QueryResponse)
async def query_knowledge(request: QueryRequest):
    """
    Query the knowledge base using RAG (Retrieval-Augmented Generation).
    Stub implementation - will implement full RAG pipeline in Phase 3.
    """
    # Stub response
    return QueryResponse(
        answer=f"This is a stub response for: '{request.query}'. "
               f"Difficulty level: {request.difficulty}. "
               f"In Phase 3, this will use vector search + LLM generation.",
        sources=["document_1.pdf", "document_2.txt"],
        confidence=0.85
    )

@app.get("/api/progress")
async def get_progress():
    """
    Get user learning progress and statistics.
    Stub implementation - will connect to SQLite database in Phase 4.
    """
    return {
        "topics_studied": 0,
        "quizzes_completed": 0,
        "average_score": 0.0,
        "streak_days": 0,
        "badges": [],
        "status": "stub_data"
    }

@app.get("/api/subjects")
async def get_subjects():
    """
    Get list of available subjects/topics in the knowledge base.
    Will be implemented with vector store in Phase 2.
    """
    return {
        "subjects": ["Mathematics", "Science", "History", "Literature"],
        "total_documents": 0,
        "status": "stub_data"
    }

if __name__ == "__main__":
    # Run the server
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,  # Auto-reload on code changes during development
        log_level="info"
    )
