# AI Recruit

An AI-powered recruitment platform with role-based portals for **Candidates**, **HR Recruiters**, and **Administrators**. Built with a **Django REST Framework** backend and a **React + Vite** frontend.

---

## Features

- **Role-Based Dashboards**
  - **Candidate Portal**: Browse open jobs, apply with resumes (`.pdf` / `.docx`), track application status, and manage candidate profile.
  - **HR Portal**: Create and manage job listings, review candidate applications with AI match scores and explanations, and configure HR settings.
  - **Admin Portal**: Manage users, monitor AI engine status and bias audits, inspect security logs, and configure platform settings.
- **AI Resume Screening**: Evaluates resumes against job requirements using Groq AI (`ai_engine`).
- **JWT Authentication**: Secure login/registration with `djangorestframework-simplejwt`.
- **Analytics & Reports**: Application statistics and bias summary endpoints (`reports`).

---

## Tech Stack

- **Backend**: Python 3.13, Django 6.0, Django REST Framework, SimpleJWT, PostgreSQL (`dj-database-url` / `psycopg2`), `django-cors-headers`, WhiteNoise, Groq SDK
- **Frontend**: React 19, Vite 6, Material UI (`@mui/material`), React Router v7, Axios

---

## Project Structure

```text
AI_Recruiter/
├── backend_v2/
│   └── recruitment/
│       ├── ai_engine/       # AI resume parsing, scoring & bias audit
│       ├── applications/    # Job applications & match scores
│       ├── jobs/            # Job listings & requirements
│       ├── recruitment/     # Django project settings & root URLs
│       ├── reports/         # Analytics & bias summary endpoints
│       ├── users/           # Custom user model, auth, notifications & security
│       ├── manage.py
│       └── requirements.txt
└── frontend/
    └── recruitment_frontend/
        ├── src/
        │   ├── config.js    # API base URL configuration
        │   └── pages/       # Candidate, HR, Admin & Landing pages
        └── package.json
```

---

## Running Locally on Your PC

### Prerequisites

Make sure you have the following installed:

- [Git](https://git-scm.com/downloads)
- [Python 3.11+](https://www.python.org/downloads/) (tested on Python 3.13)
- [Node.js 18+](https://nodejs.org/) (includes `npm`)
- [PostgreSQL](https://www.postgresql.org/download/) (running locally, or a remote PostgreSQL connection string)

---

### 1. Download (Clone) from GitHub

Open a terminal (PowerShell, Command Prompt, or Bash) and run:

```bash
git clone https://github.com/Smeeks01only/AI_Recruiter.git
cd AI_Recruiter
```

---

### 2. Backend Setup (Django)

1. **Navigate to the backend directory:**

   ```bash
   cd backend_v2/recruitment
   ```

2. **Create and activate a virtual environment:**

   - **Windows (PowerShell):**
     ```powershell
     python -m venv .venv
     .\.venv\Scripts\Activate.ps1
     ```
   - **Windows (Command Prompt):**
     ```cmd
     python -m venv .venv
     .venv\Scripts\activate.bat
     ```
   - **macOS / Linux:**
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

3. **Install Python dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

4. **Create a `.env` file** inside `backend_v2/recruitment/`:

   ```env
   SECRET_KEY=your-local-secret-key
   DEBUG=True
   ALLOWED_HOSTS=127.0.0.1,localhost

   # PostgreSQL connection string (update user, password, port, and db name to match your local Postgres)
   DATABASE_URL=postgres://postgres:yourpassword@localhost:5432/Recruitmentv2

   # AI API Key(s)
   GROQ_API_KEY=your-groq-api-key
   GEMINI_API_KEY=your-gemini-api-key

   # CORS (allow local Vite dev servers)
   CORS_ALLOW_ALL_ORIGINS=True
   CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174

   # Optional: Email SMTP settings
   EMAIL_HOST_USER=
   EMAIL_HOST_PASSWORD=
   ```

   > **Tip (SQLite quick-start):** If you don't have PostgreSQL set up yet, you can set `DATABASE_URL=sqlite:///db.sqlite3` in `.env` for local testing.

5. **Create the PostgreSQL database** (skip if using SQLite):

   In `psql` or pgAdmin, create the database matching your `DATABASE_URL` (e.g. `Recruitmentv2`):

   ```sql
   CREATE DATABASE "Recruitmentv2";
   ```

6. **Run database migrations:**

   ```bash
   python manage.py migrate
   ```

7. **(Optional) Create an admin superuser:**

   ```bash
   python manage.py createsuperuser
   ```

8. **Start the Django backend server:**

   ```bash
   python manage.py runserver 8000
   ```

   The API will be available at `http://127.0.0.1:8000`.

---

### 3. Frontend Setup (React + Vite)

Open a **second terminal** in the project root (`AI_Recruiter`):

1. **Navigate to the frontend directory:**

   ```bash
   cd frontend/recruitment_frontend
   ```

2. **Install Node dependencies:**

   ```bash
   npm install
   ```

3. **(Optional) Configure API URL:**

   By default, `src/config.js` points to `http://127.0.0.1:8000`. If your backend runs on a different URL or port, create a `.env` file in `frontend/recruitment_frontend/`:

   ```env
   VITE_API_BASE_URL=http://127.0.0.1:8000
   ```

4. **Start the Vite development server:**

   ```bash
   npm run dev
   ```

5. **Open the app in your browser:**

   Vite will print the local URL in the terminal (usually `http://localhost:5173` or `http://localhost:5174`). Make sure the Django backend is running at the same time on port `8000`.

---

## API Endpoints Overview

| Prefix | App | Description |
| :--- | :--- | :--- |
| `/admin/` | Django Admin | Built-in admin panel |
| `/api/users/` | `users` | Auth (login/register), user management, notifications, security |
| `/api/jobs/` | `jobs` | Job postings and requirements |
| `/api/applications/` | `applications` | Candidate applications and AI match scores |
| `/api/ai_engine/` | `ai_engine` | Resume upload/parsing, model status, bias report |
| `/api/reports/` | `reports` | Recruitment analytics and bias summaries |
