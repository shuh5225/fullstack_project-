# Placement Preparation Portal — SQLite Edition

No cloud database needed. Everything runs locally.

## Tech Stack
- Frontend: React 18 + Tailwind CSS (Vite)
- Backend: Node.js + Express
- Database: SQLite (single file — database.db)
- Analytics: FastAPI (optional)

## How to Run

### Step 1 — Install dependencies
Terminal 1 (server):
  cd server
  npm install

Terminal 2 (client):
  cd client
  npm install

### Step 2 — Seed the database (run ONCE)
  cd server
  node seed.js

### Step 3 — Start the servers

Terminal 1 (backend):
  cd server
  npm run dev

Terminal 2 (frontend):
  cd client
  npm run dev

### Step 4 — Open the site
  http://localhost:5173

No .env file needed. No internet needed. No Supabase needed.
