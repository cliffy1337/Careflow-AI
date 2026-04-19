# Health AI Platform

AI-first digital health system that enables healthcare workers and program teams to query, analyze, and interact with health data using natural language.

This project demonstrates how large language models (LLMs) can be integrated into real-world data systems to reduce reporting burden, improve decision-making speed, and unify fragmented health data sources.

---

## 🔍 Overview

![Status](https://img.shields.io/badge/status-in--development-yellow)

Health systems in low-resource environments often rely on multiple disconnected platforms (e.g., DHIS2, CommCare, ODK). Data exists, but accessing and interpreting it is slow, manual, and error-prone.

This platform provides a **conversational interface over structured health data**, backed by a production-style backend architecture.

Users can:
- Ask questions in plain language
- Retrieve structured health insights
- Generate summaries and reports automatically

---

## 🎯 Key Capabilities

### 1. AI Chat Interface (Primary Entry Point)
- Natural language queries over health data
- Context-aware responses
- Designed for non-technical users (e.g., health officers)

### 2. LLM Integration Layer
- Encapsulated AI service (provider-agnostic)
- Prompt orchestration and response handling
- Structured tool-calling (no direct DB exposure to LLM)

### 3. Data Access & Integration
- API-first backend (Django REST Framework)
- Designed to integrate with:
  - DHIS2
  - CommCare
  - External APIs
- Modular ingestion pipeline (extensible)

### 4. Analytics & Reporting
- On-demand summaries generated via AI
- Aggregated metrics from structured datasets
- Foundation for anomaly detection and forecasting

### 5. Asynchronous Processing
- Celery + Redis for:
  - Data ingestion
  - Background processing
  - Scheduled jobs

---

## 🤖 AI Design

This system treats AI as a **core architectural layer**, not an add-on.

### Principles:
- AI is isolated behind a service layer (`ai_engine`)
- LLMs do not directly access the database
- All structured operations go through controlled tools/APIs
- System supports:
  - Prompt engineering
  - Retrieval-Augmented Generation (RAG)
  - Tool-based query execution

### Example Interaction:
```

User: "Which facilities reported the highest malaria cases this month?"

System:

1. Interprets intent
2. Calls structured query tool
3. Retrieves data from database
4. Returns summarised answer via LLM

```

---

## 🏗️ Architecture

### Backend
- Django
- Django REST Framework
- Modular app structure (domain-driven)

### AI Layer
- LLM service abstraction (OpenAI-compatible)
- Prompt + tool orchestration
- Extensible for multiple providers

### Data Layer
- PostgreSQL (primary store)
- Optional vector store for embeddings (future)

### Async Layer
- Celery workers
- Redis broker

### Frontend
- Angular-based UI (chat + dashboards)

### Infrastructure
- Dockerized services
- Nginx (optional reverse proxy)

---

## ⚙️ Tech Stack

- Python (Django, DRF)
- Angular
- PostgreSQL
- Redis
- Celery
- OpenAI / LLM APIs
- Docker

---

## 📁 Project Structure

```

backend/
apps/
chatbot/        # chat endpoints
ai_engine/      # LLM + AI orchestration
health_data/    # domain models + queries
integrations/   # external system connectors
config/           # settings, celery config

frontend/
chat/             # chat UI
dashboards/       # analytics views

infra/
docker/           # container configs

````

---

## 🚀 Running Locally

```bash
docker compose up --build
````

Or backend only:

```bash
cd backend
python manage.py runserver
```

---

## 🔐 Environment Variables

See `.env.example`

Key variables:

* `OPENAI_API_KEY`
* `DB_*`
* `REDIS_URL`

---

## 📊 Example Use Cases

* District health officer:

  > “Summarise malaria cases for the past 4 weeks”

* Program manager:

  > “Which facilities have inconsistent reporting?”

* System response:

  * Structured data + natural language explanation
  * Actionable insights

---

## 🧠 Engineering Highlights

This project demonstrates:

* Clean separation between AI and application logic
* Tool-based LLM design (prevents hallucinated data access)
* API-driven system architecture
* Background task orchestration with Celery
* Scalable integration patterns for external systems
* Production-oriented configuration (Docker, env-based settings)

---

## 📌 Why This Project

Built to showcase capability in:

* AI-powered application development
* Digital health systems engineering
* Backend architecture for data-heavy environments
* Integrating LLMs into real-world workflows

---

## 🧪 Status

Active portfolio project.

Planned extensions:

* RAG over health documents
* Multi-language support
* Offline-first mobile interface
* Predictive analytics (disease trends)

---

## 📬 Contact

Relevant for roles in:

* AI Engineering
* Digital Health Systems
* Backend / Platform Engineering
* Data & Applied AI Systems

```