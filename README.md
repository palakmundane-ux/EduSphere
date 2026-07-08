# EduSphere — Smart Online Examination Portal

A MERN-stack scaffold: Node/Express/MongoDB backend + React/Vite/Tailwind frontend,
covering auth, exams, questions, results, and analytics with a premium blue/slate UI.

## Structure

```
edusphere/
├── backend/     Express API (JWT auth, MongoDB models, role-based routes)
└── frontend/    React 19 + Vite + Tailwind + Chart.js
```

## Running it

### Backend
```bash
cd backend
npm install
cp .env.example .env      # fill in MONGO_URI and JWT_SECRET
npm run dev                # http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env       # points to the API above
npm run dev                 # http://localhost:5173
```

## What's included

**Backend** — models (User, Exam, Question, Result, Notification), JWT auth with
role middleware (admin/faculty/student), full CRUD for exams and questions, an
auto-grading exam-submission endpoint, results with ranking, and analytics
endpoints for both admin and student views.

**Frontend** — a full premium landing page (hero, features, dashboard mockup,
testimonials, FAQ), login/register with validation, and the four sections you
asked for:
- **Admin Dashboard** — stats, recent exams, student & exam management
- **Student Dashboard** — upcoming exams, a working exam-taking flow with timer UI,
  question palette, and auto-grading on submit
- **Result** — per-student result cards with marks, percentage, grade, pass/fail
- **Analysis** — real Chart.js bar/pie charts wired to live backend analytics

## Honest scope note

Your original brief listed dozens of additional features (certificate generation,
QR verification, proctoring, CSV import/export, leaderboards, live monitoring,
department/course management, etc.). Building every one of those to production
quality isn't realistic in a single pass, so this scaffold gives you a **real,
working core** — genuine auth, database models, CRUD, grading logic, and charts,
not placeholder UI — that you can extend feature by feature. The architecture
(separate controllers/routes/models on the backend, page-per-feature on the
frontend) is set up so adding the remaining features is mostly "add a model +
controller + route" and "add a page + sidebar link."
