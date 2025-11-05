# Changelog

All notable changes to the AITutor project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2025-11-05

### Added - Phase 1: Scaffold & Local Setup
- **Monorepo Structure**: Created organized directory structure (backend/, frontend/, services/, docs/, tests/)
- **FastAPI Backend**: Complete API server with 6 endpoints (health, upload, embed, query, progress, subjects)
- **React Frontend**: Modern UI with Vite, TailwindCSS, and Lucide icons
- **Docker Configuration**: Full containerization with docker-compose.yml
- **API Documentation**: Auto-generated Swagger docs at /docs
- **Test Suite**: Comprehensive API endpoint testing
- **Environment Configuration**: .env template with Groq API setup
- **Phase Documentation**: Complete learning guide with architecture diagrams

### Technical Details
- **Backend**: FastAPI + Uvicorn + Pydantic validation
- **Frontend**: React 18 + Vite + TailwindCSS + Axios
- **Database**: SQLite (prepared) + Chroma vector DB (configured)
- **LLM**: Groq API integration (llama-3.1-70b-versatile)
- **Containerization**: Docker + Docker Compose with persistent volumes

### Features
- Health check endpoint with real-time status
- File upload interface (supports .txt, .pdf, .md)
- Query interface with difficulty levels
- Progress dashboard (placeholder data)
- Subject browser (placeholder data)
- CORS configuration for frontend-backend communication
- IPv4/IPv6 connection handling

### Documentation
- Complete Phase 1 documentation with learning concepts
- Architecture diagrams (Mermaid format)
- Setup instructions for both Docker and manual deployment
- API endpoint documentation
- Troubleshooting guide

### Known Limitations (Phase 1)
- All API responses are stub data
- No actual document processing
- No vector embeddings
- No LLM integration
- No persistent data storage

**Next**: Phase 2 will implement real embeddings and vector search capabilities.

---

## Upcoming Releases

### [0.2.0] - Phase 2: Embeddings & Vector Store (Planned)
- Real document embedding pipeline
- Chroma vector database integration
- Semantic similarity search
- Subject indexing and organization

### [0.3.0] - Phase 3: RAG Implementation (Planned)
- LLM integration with Groq API
- Retrieval-Augmented Generation pipeline
- Real AI-powered responses
- Source attribution and confidence scoring

### [0.4.0] - Phase 4: Quiz Generation (Planned)
- Automated quiz generation from documents
- Multiple choice and short answer questions
- Instant grading and feedback
- Progress tracking and analytics
