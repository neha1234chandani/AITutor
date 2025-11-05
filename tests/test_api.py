"""
Basic smoke tests for AITutor API
These tests verify that the API endpoints are working correctly.
"""

import pytest
import httpx
from fastapi.testclient import TestClient
import sys
import os

# Add backend to path
sys.path.append(os.path.join(os.path.dirname(__file__), '../backend'))

from main import app

client = TestClient(app)

def test_health_endpoint():
    """Test that the health endpoint returns a successful response."""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "timestamp" in data
    assert data["version"] == "0.1.0"

def test_query_endpoint():
    """Test the query endpoint with a sample question."""
    response = client.post("/api/query", json={
        "query": "What is machine learning?",
        "top_k": 5,
        "difficulty": "beginner"
    })
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert "sources" in data
    assert "confidence" in data
    assert isinstance(data["sources"], list)

def test_embed_endpoint():
    """Test the embed endpoint with sample text."""
    response = client.post("/api/embed", json={
        "text": "This is a test document about artificial intelligence.",
        "subject": "AI"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "embedded"
    assert "embedding_id" in data

def test_progress_endpoint():
    """Test the progress endpoint."""
    response = client.get("/api/progress")
    assert response.status_code == 200
    data = response.json()
    assert "topics_studied" in data
    assert "quizzes_completed" in data
    assert "average_score" in data

def test_subjects_endpoint():
    """Test the subjects endpoint."""
    response = client.get("/api/subjects")
    assert response.status_code == 200
    data = response.json()
    assert "subjects" in data
    assert isinstance(data["subjects"], list)

def test_upload_endpoint():
    """Test file upload endpoint."""
    # Create a test file
    test_content = b"This is a test document content."
    
    response = client.post(
        "/api/upload",
        files={"file": ("test.txt", test_content, "text/plain")}
    )
    assert response.status_code == 200
    data = response.json()
    assert "filename" in data
    assert data["filename"] == "test.txt"

def test_upload_invalid_file():
    """Test upload with invalid file type."""
    test_content = b"Invalid file content"
    
    response = client.post(
        "/api/upload",
        files={"file": ("test.exe", test_content, "application/octet-stream")}
    )
    assert response.status_code == 400
    assert "Unsupported file type" in response.json()["detail"]
