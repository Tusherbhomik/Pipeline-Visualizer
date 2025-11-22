# Pipeline Visualizer

A modern web application to visualize GitHub Actions pipelines in real-time with interactive flow diagrams.

### 🚀 [Live Demo](https://pipeline-visualizer-mauve.vercel.app)

![Pipeline Visualizer](https://img.shields.io/badge/GitHub-Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Deployed on Render](https://img.shields.io/badge/Render-Deployed-46E3B7?style=for-the-badge&logo=render&logoColor=white)

## Features

- 🔐 **GitHub OAuth** - Secure authentication with your GitHub account
- 📊 **Visual Pipeline** - Interactive flow diagrams powered by React Flow
- ⚡ **Real-time Updates** - Live status updates for running workflows
- 🔍 **Job Details** - Detailed view of job steps and durations
- 📁 **Repository Browser** - Easy navigation through your repositories
- 🌙 **Dark Theme** - Modern dark UI design

## Screenshots

| Login | Dashboard |
|-------|-----------|
| ![Login](https://via.placeholder.com/400x250/1a1a2e/ffffff?text=Login+Page) | ![Dashboard](https://via.placeholder.com/400x250/1a1a2e/ffffff?text=Pipeline+Dashboard) |

> 💡 *Replace placeholder images with actual screenshots of your deployed app!*

## Tech Stack

### Frontend
- React 19 + Vite
- React Flow (pipeline visualization)
- React Router (navigation)
- Tailwind CSS (styling)
- Axios (HTTP client)
- Lucide React (icons)

### Backend
- FastAPI (Python web framework)
- httpx (async HTTP client)
- Pydantic (data validation)

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                            │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Vercel (Frontend)                            │
│              React + Vite + Tailwind CSS                        │
│         pipeline-visualizer-mauve.vercel.app                    │
└─────────────────────────┬───────────────────────────────────────┘
                          │ API Calls
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Render (Backend)                             │
│                   FastAPI + Python                              │
│            pipeline-visualizer-api.onrender.com                 │
└─────────────────────────┬───────────────────────────────────────┘
                          │ OAuth + REST API
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                      GitHub API                                 │
│              Repos, Workflows, Actions, Jobs                    │
└─────────────────────────────────────────────────────────────────┘
```

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- GitHub OAuth App credentials

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/pipeline-visualizer.git
cd pipeline-visualizer
```

### 2. Setup Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

Edit `.env` with your GitHub OAuth credentials:

```env
GITHUB_CLIENT_ID=your_client_id_here
GITHUB_CLIENT_SECRET=your_client_secret_here
FRONTEND_URL=http://localhost:5173
SECRET_KEY=your-secret-key-change-in-production
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Create .env file (optional, defaults to localhost:8000)
cp .env.example .env

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
pipeline-visualizer/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI app entry point
│   │   ├── config.py         # Configuration settings
│   │   ├── routes/
│   │   │   ├── auth.py       # OAuth endpoints
│   │   │   └── github.py     # GitHub API endpoints
│   │   └── services/
│   │       └── github_service.py  # GitHub API client
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── PipelineVisualizer.jsx
│   │   │   ├── PipelineNodes.jsx
│   │   │   └── JobDetails.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── AuthSuccessPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## API Endpoints

### Authentication
- `GET /auth/login` - Redirect to GitHub OAuth
- `GET /auth/callback` - OAuth callback handler
- `GET /auth/user?token=...` - Get current user info

### GitHub Data
- `GET /github/repos` - List user's repositories
- `GET /github/repos/{owner}/{repo}/workflows` - Get repository workflows
- `GET /github/repos/{owner}/{repo}/runs` - Get workflow runs
- `GET /github/repos/{owner}/{repo}/runs/{run_id}/jobs` - Get run jobs

## Deployment

### Backend (Render)

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables from `.env`

### Frontend (Vercel)

1. Import your repository on [Vercel](https://vercel.com)
2. Set the root directory to `frontend`
3. Add environment variable:
   - `VITE_API_URL` = your Render backend URL

### Update OAuth App

After deployment, update your GitHub OAuth App:
- **Homepage URL:** Your Vercel frontend URL
- **Callback URL:** Your Render backend URL + `/auth/callback`

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for your portfolio!

## Acknowledgments

- [React Flow](https://reactflow.dev/) for the amazing flow diagram library
- [FastAPI](https://fastapi.tiangolo.com/) for the high-performance Python framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
