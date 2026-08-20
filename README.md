# Manuscript Restoration Platform

A full-stack manuscript digitization and restoration platform combining a React + Vite
frontend with a FastAPI backend for image processing and document management.

## Project Structure

```
SOAIDEATHON-S9/
├── frontend/          # React + Vite + TypeScript UI (port 3009)
│   ├── src/           # React components, pages, hooks, services
│   ├── dist/          # Production build output (static files)
│   └── package.json
├── backend/           # FastAPI backend (port 8009)
│   ├── app/           # API routes, models, database, config
│   ├── requirements.txt
│   └── run.py
├── run_all.py         # One-command combined server
├── assets/            # Working demo images
└── README.md
```

## Prerequisites

- **Python** 3.12+
- **Node.js** 20+
- **npm**

## Quick Start (One Command)

The simplest way to run the entire platform:

```bash
python run_all.py
```

This starts:
- **Frontend** at http://localhost:3009
- **Backend API** at http://localhost:8009

### Running the Frontend Only

For development with hot reload:

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server runs on http://localhost:3009 and proxies `/api` requests
to the backend.

### Running the Backend Only

```bash
cd backend
python -m venv venv
venv\Scripts\activate      # Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
python run.py
```

The FastAPI backend runs on http://localhost:8009.

## Usage

1. Start the application (via `run_all.py` or individually).
2. Open http://localhost:3009 in your browser.
3. Upload manuscript images and use the restoration tools.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/manuscripts` | List all manuscripts |
| POST   | `/api/manuscripts/upload` | Upload a new manuscript image |
| GET    | `/api/manuscripts/{id}` | Get manuscript details |
| GET    | `/api/processing/status/{id}` | Check processing status |

## Working Demo

The `assets/` folder contains sample manuscript images that can be used
to test the upload and restoration workflow.

![Sample manuscript 1](assets/1.png)

![Sample manuscript 2](assets/2.png)

![Sample manuscript 3](assets/3.png)

![Sample manuscript 4](assets/4.png)

![Sample manuscript 5](assets/5.png)
