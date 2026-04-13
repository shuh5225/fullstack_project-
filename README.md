# Placement Portal

A comprehensive full-stack placement portal application built with modern web technologies, featuring user authentication, resume management, quizzes, roadmaps, and analytics.

## Tech Stack

### Frontend
- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

### Backend
- **Node.js + Express** - REST API server
- **FastAPI** - Python backend service for analytics and resume scoring
- **Supabase** - Authentication and database

### Tools & Dependencies
- SQLite - Local database
- Uvicorn - ASGI server for FastAPI

## Project Structure

```
placement-portal-noauth/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context (Auth context)
│   │   ├── utils/          # Utility functions and API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                 # Node.js/Express backend
│   ├── controllers/        # Route controllers
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── config/             # Configuration files
│   ├── index.js
│   └── package.json
│
├── fastapi_service/        # Python FastAPI service
│   ├── routers/            # API route handlers
│   ├── utils/              # Utility modules
│   ├── main.py
│   └── requirements.txt
│
└── .gitignore
```

## Features

- **User Authentication** - Sign up and login functionality
- **Dashboard** - User dashboard with personalized content
- **Resume Management** - Upload and manage resumes
- **Quiz System** - Take quizzes and track scores
- **Roadmaps** - Learning roadmaps for career development
- **Wiki** - Knowledge base and resources
- **Analytics** - Track user performance and analytics
- **Resume Scoring** - AI-based resume analysis

## Prerequisites

- **Node.js** (v14 or higher)
- **Python** (v3.8 or higher)
- **npm** or **yarn** package manager
- **Git**

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd placement-portal-noauth
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Install FastAPI Service Dependencies

```bash
cd ../fastapi_service
pip install -r requirements.txt
```

### 5. Setup Environment Variables

Create `.env` files in the necessary directories:

**client/.env**
```
VITE_API_URL=http://localhost:3000
VITE_FASTAPI_URL=http://localhost:8000
```

**server/.env**
```
PORT=3000
DATABASE_URL=sqlite:///placement.db
SUPABASE_URL=<your-supabase-url>
SUPABASE_KEY=<your-supabase-key>
```

**fastapi_service/.env**
```
DATABASE_URL=sqlite:///./analytics.db
```

## Running the Application

### Development Setup

Open 3 separate terminals and run each service:

**Terminal 1 - Frontend (React + Vite)**
```bash
cd client
npm run dev
```
Frontend will run on `http://localhost:5173`

**Terminal 2 - Backend (Node.js + Express)**
```bash
cd server
npm run dev
```
Backend API will run on `http://localhost:3000`

**Terminal 3 - FastAPI Service**
```bash
cd fastapi_service
uvicorn main:app --reload --port 8000
```
FastAPI service will run on `http://localhost:8000`

### Production Build

**Frontend**
```bash
cd client
npm run build
```

**Backend**
```bash
cd server
npm start
```

**FastAPI**
```bash
cd fastapi_service
uvicorn main:app --port 8000
```

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Quiz Routes
- `GET /api/quizzes` - Get all quizzes
- `POST /api/quizzes/:id/submit` - Submit quiz answers

### Resume Routes
- `POST /api/resume/upload` - Upload resume
- `GET /api/resume` - Get user resume

### Analytics Routes
- `GET /api/analytics` - Get user analytics
- `POST /api/analytics/track` - Track user activity

### Roadmaps Routes
- `GET /api/roadmaps` - Get all roadmaps

### Wiki Routes
- `GET /api/wiki` - Get wiki content

## Database

### SQLite Setup

Run the provided SQL script to initialize the database:

```bash
sqlite3 placement.db < INSERT_DEMO_USER.sql
```

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Commit and push to the branch
4. Create a pull request

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please open an issue in the repository.
