# Placement Preparation Portal — SQLite Edition

A comprehensive placement preparation platform for students to master Data Structures & Algorithms, DBMS, System Design, and more. Built entirely with SQLite for offline-first, zero-configuration deployment.

**No cloud database needed. Everything runs locally. No .env file. No internet required.**

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🎯 Roadmaps
- Structured learning paths for DSA, DBMS, System Design, and Web Development
- Step-by-step milestones with resources and progress tracking
- 12+ topics covered comprehensively

### 💡 Quizzes
- Multiple-choice questions with instant feedback
- Topic-wise quiz attempts tracked
- Score tracking and performance analytics

### 📄 Resume Builder
- Create and manage professional resumes
- Real-time preview
- Export functionality

### 📚 Wiki/Knowledge Base
- Comprehensive documentation for interview concepts
- Quick reference guide for placement preparation
- 6+ wiki entries for core topics

### 📊 Analytics Dashboard
- Track learning progress
- View quiz performance statistics
- Monitor preparation status

## 🛠 Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | React 18 + Tailwind CSS (Vite) |
| **Backend** | Node.js + Express.js |
| **Database** | SQLite3 (better-sqlite3) |
| **Build Tool** | Vite |
| **Package Manager** | npm |
| **Analytics (Optional)** | FastAPI (Python) |

## 📁 Project Structure

```
placement-sqlite/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout/
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── QuizPage.jsx
│   │   │   ├── ResumePage.jsx
│   │   │   ├── RoadmapsPage.jsx
│   │   │   └── WikiPage.jsx
│   │   ├── utils/
│   │   │   └── api.js              # API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── server/                          # Express backend
│   ├── config/
│   │   └── db.js                   # SQLite connection
│   ├── routes/
│   │   ├── quizzes.js
│   │   ├── resume.js
│   │   ├── roadmaps.js
│   │   └── wiki.js
│   ├── index.js                     # Express server
│   ├── seed.js                      # Database seeder
│   ├── package.json
│   └── database.db                  # SQLite database (auto-created)
│
├── fastapi_service/                 # Optional Python service
│   ├── main.py
│   ├── routers/
│   │   ├── analytics.py
│   │   └── resume.py
│   ├── utils/
│   │   ├── analytics_store.py
│   │   └── scorer.py
│   └── requirements.txt
│
└── README.md
```

## 📦 Prerequisites

- **Node.js** v18+ (https://nodejs.org/)
- **npm** v9+ (comes with Node.js)
- **Python 3.8+** (optional, only for FastAPI service)

## 🚀 Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/shuh5225/PLacement_portal.git
cd placement-sqlite
```

### Step 2: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../client
npm install
```

### Step 4: (Optional) Setup FastAPI Service
```bash
cd ../fastapi_service
pip install -r requirements.txt
```

## 💻 Usage

### Quick Start (3 steps)

**Terminal 1 - Backend:**
```bash
cd server
node seed.js    # Seeds database (run once)
npm run dev     # Starts Express server on port 5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev     # Starts Vite dev server on port 5173
```

**Terminal 3 - Analytics (Optional):**
```bash
cd fastapi_service
python main.py  # Starts FastAPI on port 8000
```

Then open your browser and navigate to:
```
http://localhost:5173
```

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with auto-reload (nodemon)
- `npm start` - Start production server
- `node seed.js` - Populate database with sample data

**Frontend:**
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

#### Roadmaps
- `GET /roadmaps` - Fetch all roadmaps
- `GET /roadmaps/:id` - Fetch specific roadmap
- `POST /roadmaps/:id/progress` - Update roadmap progress

#### Quizzes
- `GET /quizzes` - Fetch all quizzes
- `GET /quizzes/:id` - Fetch specific quiz
- `POST /quizzes/:id/attempt` - Submit quiz attempt
- `GET /quizzes/attempts/:userId` - Get user's quiz attempts

#### Resumes
- `GET /resumes/:userId` - Fetch user's resume
- `POST /resumes` - Create new resume
- `PUT /resumes/:id` - Update resume
- `DELETE /resumes/:id` - Delete resume

#### Wiki
- `GET /wiki` - Fetch all wiki entries
- `GET /wiki/:id` - Fetch specific wiki entry

## 🗄️ Database Schema

### Tables

**users**
- id (INTEGER PRIMARY KEY)
- name, email, role, semester, branch

**roadmaps**
- id (INTEGER PRIMARY KEY)
- title, topic, description, icon, steps, total_steps

**quizzes**
- id (INTEGER PRIMARY KEY)
- title, questions, topic

**quiz_attempts**
- id (INTEGER PRIMARY KEY)
- user_id, quiz_id, score, timestamp

**resumes**
- id (INTEGER PRIMARY KEY)
- user_id, name, contact, summary, experience, skills, education

**wiki_entries**
- id (INTEGER PRIMARY KEY)
- title, content, category, tags

**roadmap_progress**
- id (INTEGER PRIMARY KEY)
- user_id, roadmap_id, completed_steps

## 🐛 Troubleshooting

### Issue: `better-sqlite3` build fails
**Solution:** Update to latest version
```bash
npm install better-sqlite3@latest
```

### Issue: Port 5000 or 5173 already in use
**Solution:** Kill process or specify different port in code

### Issue: Database not found
**Solution:** Run seed script again
```bash
cd server
node seed.js
```

### Issue: CORS errors
**Solution:** Frontend automatically configured to `http://localhost:5000` - ensure backend is running

## 📝 Seeded Data

Running `node seed.js` populates the database with:
- ✓ 5 comprehensive roadmaps (DSA, DBMS, System Design, Web Dev, etc.)
- ✓ 4 sample quizzes with questions
- ✓ 6 wiki entries with placement preparation content
- ✓ 1 demo student user account

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Shuh5225**
- GitHub: [@shuh5225](https://github.com/shuh5225)
- Repository: [PLacement_portal](https://github.com/shuh5225/PLacement_portal)

## 🎯 Future Enhancements

- [ ] Mock interview scheduling
- [ ] Company-specific interview questions
- [ ] Real-time collaboration features
- [ ] Mobile app support
- [ ] More advanced analytics
- [ ] AI-powered resume feedback
- [ ] Interview prep video library

---

**Built with ❤️ for placement success | No database credentials needed | Works offline**
