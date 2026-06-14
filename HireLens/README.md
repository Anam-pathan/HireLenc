# HireLens: AI Powered Resume Analyser & Job Matcher

HireLens is a full-stack Django + React project for uploading resumes, extracting candidate details, scoring resume quality, matching resumes against job descriptions, identifying missing skills, and recommending suitable roles.

## Tech Stack

- Backend: Python, Django, Django REST Framework, MySQL, Simple JWT, PDF/DOCX parsing
- Frontend: React, Vite, Tailwind CSS, Axios, React Router
- Editor: VS Code

## Project Structure

```text
HireLens/
├── backend/
│   ├── hirelens_backend/
│   ├── apps/
│   │   ├── accounts/
│   │   ├── resumes/
│   │   ├── matcher/
│   │   └── recommendations/
│   ├── media/
│   ├── static/
│   ├── requirements.txt
│   ├── manage.py
│   └── .env
└── frontend/
    ├── src/
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Create a MySQL database:

```sql
CREATE DATABASE hirelens_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Update `backend/.env`:

```env
DB_NAME=hirelens_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306
SECRET_KEY=your_secret_key
DEBUG=True
```

Run migrations and start the API:

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend runs at `http://localhost:8000`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

Optional frontend environment file:

```env
VITE_API_URL=http://localhost:8000/api
```

## Main API Endpoints

### Auth

- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `GET /api/auth/profile/`

### Resume

- `POST /api/resumes/upload/`
- `GET /api/resumes/`
- `GET /api/resumes/:id/`
- `DELETE /api/resumes/:id/`
- `POST /api/resumes/:id/analyze/`

### Matcher

- `POST /api/matcher/match/`
- `GET /api/matcher/results/`

### Recommendations

- `GET /api/recommendations/`

## Sample API Requests

Register:

```json
{
  "username": "viren",
  "email": "viren@example.com",
  "password": "StrongPass123"
}
```

Login response:

```json
{
  "refresh": "jwt-refresh-token",
  "access": "jwt-access-token",
  "user": {
    "id": 1,
    "username": "viren",
    "email": "viren@example.com",
    "is_staff": false,
    "created_at": "2026-06-10T09:30:00Z"
  }
}
```

Resume upload:

```bash
curl -X POST http://localhost:8000/api/resumes/upload/ ^
  -H "Authorization: Bearer ACCESS_TOKEN" ^
  -F "file=@resume.pdf"
```

Job matcher request:

```json
{
  "resume_id": 1,
  "title": "Full Stack Developer",
  "description": "We need Python, Django, React, MySQL, REST API, Docker and AWS experience."
}
```

Sample job matcher response:

```json
{
  "id": 3,
  "resume": 1,
  "resume_name": "Viren Shah",
  "job_description": 3,
  "job_title": "Full Stack Developer",
  "match_score": 67,
  "matched_skills": ["Django", "Mysql", "Python", "React"],
  "missing_skills": ["Aws", "Docker"],
  "suggestions": [
    "Prioritize learning: Aws, Docker.",
    "Add missing role keywords and quantify experience around matched skills."
  ],
  "created_at": "2026-06-10T10:00:00Z"
}
```

## Notes

- Resume NLP is intentionally simple and beginner-friendly: it extracts text, cleans text, detects contact details, matches skills from a predefined list, scores sections, and creates suggestions.
- Admin users can view all users, resumes, match history, and recommendations through Django admin and admin API list endpoints.
- Uploaded files are stored in `backend/media/resumes/`.
