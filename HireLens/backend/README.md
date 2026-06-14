# HireLens Backend

Django REST API for authentication, resume parsing, NLP analysis, job matching, and recommendations.

## Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Environment

Copy and edit `.env`:

```env
DB_NAME=hirelens_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306
SECRET_KEY=your_secret_key
DEBUG=True
```

## Apps

- `accounts`: register, login, JWT profile, admin user list
- `resumes`: upload PDF/DOCX, parse text, extract fields, score resumes
- `matcher`: compare resume skills to job description skills
- `recommendations`: recommend roles from latest resume skills
