# ⚡ TaskForge

> **Production-grade task management with Brutalist design.** Built for professionals and teams managing complex workloads.

![TaskForge Banner](https://img.shields.io/badge/TaskForge-Brutalist%20Design-FFD60A?style=for-the-badge&labelColor=000000)
![Stack](https://img.shields.io/badge/Stack-MERN-3A86FF?style=for-the-badge&labelColor=000000)
![License](https://img.shields.io/badge/License-MIT-06D6A0?style=for-the-badge&labelColor=000000)

---

## Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Local Development](#-local-development)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Email System](#-email-system)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Deployment](#-deployment)
- [Design System](#-design-system)

---

## Overview

TaskForge is a **full-stack MERN task management platform** inspired by Linear, Notion, and ClickUp — but rawer, bolder, and faster. It ships with real email automation via cron jobs, analytics dashboards, drag-and-drop reordering, and a keyboard-first UX — all wrapped in a Brutalist design language.

Built to production standards: no auth placeholders, no hardcoded URLs, no silent failures.

---

## Features

| Feature | Details |
|---|---|
| **CRUD Tasks** | Create, read, update, delete with instant feedback |
| **Drag and Drop** | Tactile reordering with optimistic UI via @hello-pangea/dnd |
| **Email Automation** | 4 cron jobs: 24hr reminders, overdue alerts, daily digest, weekly report |
| **Analytics Dashboard** | Recharts: status donut, category bar, 7-day completion area chart |
| **Dark Mode** | Brutalist dark theme, localStorage-persisted |
| **Keyboard Shortcuts** | N new task, / search, D dark mode, Esc close |
| **Infinite Scroll** | IntersectionObserver loads more tasks on scroll |
| **Task Progress Ring** | SVG ring showing % of time elapsed until due date |
| **Live Countdown** | Refreshes every minute, turns red when urgent |
| **Loading Skeletons** | Shimmer skeletons matching card dimensions |
| **Toast Notifications** | Every API action surfaces success/error toasts |
| **Accessibility** | Focus trapping in modals, aria-label on all interactive elements |
| **Responsive** | Mobile (375px), tablet (768px), desktop (1280px+) |

---

## Tech Stack

### Frontend
| Package | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| React Router DOM v6 | Client-side routing |
| Axios | HTTP client with interceptors |
| Recharts | Analytics charts |
| @hello-pangea/dnd | Drag-and-drop (React 18 compatible) |
| react-hot-toast | Toast notifications |
| date-fns | Date formatting and countdown |
| Space Grotesk | Google Fonts primary typeface |

### Backend
| Package | Purpose |
|---|---|
| Express 4 | Web framework |
| Mongoose 8 | MongoDB ODM |
| Nodemailer | Email transport |
| node-cron | Scheduled background jobs |
| express-validator | Request validation |
| helmet | Security headers |
| morgan | HTTP request logger |
| express-rate-limit | API rate limiting |
| cors | Cross-origin resource sharing |

### Infrastructure
| Service | Role |
|---|---|
| MongoDB Atlas | Cloud database (M0 free tier) |
| Render | Backend hosting |
| Vercel | Frontend hosting |
| Gmail SMTP | Email delivery |

---

## Project Structure

```
taskforge/
├── client/                          # React 18 + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                  # Button, Input, Modal, Badge, Skeleton, Tooltip
│   │   │   ├── task/                # TaskCard, TaskModal, TaskForm, TaskList
│   │   │   ├── analytics/           # StatCard, DonutChart, BarChart, LineChart
│   │   │   ├── layout/              # Sidebar, Header, PageWrapper
│   │   │   └── common/              # EmptyState, ConfirmDialog, LoadingSpinner
│   │   ├── context/
│   │   │   ├── TaskContext.jsx       # Global task state with useReducer
│   │   │   └── ThemeContext.jsx      # Dark/light mode with localStorage
│   │   ├── hooks/
│   │   │   ├── useTasks.js           # Fetch + filter + sort + pagination
│   │   │   ├── useSearch.js          # Debounced live search (400ms)
│   │   │   ├── useDragDrop.js        # Optimistic DnD reorder + API sync
│   │   │   └── useKeyboard.js        # Global keyboard shortcut bindings
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AllTasks.jsx
│   │   │   ├── Pending.jsx
│   │   │   ├── Completed.jsx
│   │   │   ├── Overdue.jsx
│   │   │   ├── Archived.jsx
│   │   │   └── Settings.jsx
│   │   ├── services/api.js           # Axios instance + all API functions
│   │   ├── utils/
│   │   │   ├── dateUtils.js
│   │   │   ├── priorityUtils.js
│   │   │   └── validators.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css                 # Full Brutalist design system
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json                   # SPA rewrite rules
│   └── package.json
│
└── server/                           # Node.js + Express backend
    ├── config/db.js                  # Mongoose connect with retry logic
    ├── controllers/taskController.js
    ├── models/Task.js                # Mongoose schema + indexes
    ├── routes/taskRoutes.js
    ├── middlewares/
    │   ├── errorHandler.js
    │   └── validate.js
    ├── services/
    │   ├── taskService.js            # All business logic
    │   └── emailService.js           # Nodemailer + template renderer
    ├── cron/reminderJob.js           # 4 scheduled cron jobs
    ├── emails/                        # HTML email templates
    │   ├── reminder24hr.html
    │   ├── overdue.html
    │   ├── completed.html
    │   ├── dailySummary.html
    │   └── weeklyReport.html
    ├── utils/asyncHandler.js
    ├── index.js                       # Server entry point
    └── package.json
```

---

## Local Development

### Prerequisites
- Node.js 18+
- npm 9+
- MongoDB Atlas account (free M0 tier)
- Gmail account with App Password (for email features)

### 1. Clone the repo

```bash
git clone https://github.com/SadashivGawade321/tasskmaknager.git
cd tasskmaknager
```

### 2. Setup and run the backend

```bash
cd server
cp .env.example .env
# Fill in your values — see Environment Variables section below
npm install
npm run dev
```

Server runs at **http://localhost:5000**

### 3. Setup and run the frontend

```bash
cd ../client
cp .env.example .env
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**

---

## Environment Variables

### server/.env

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/taskforge
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=your_gmail_app_password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Gmail App Password setup:**
1. Enable 2-Factor Authentication on your Google account
2. Go to Google Account > Security > App Passwords
3. Create an app password for "Mail"
4. Use the 16-character code as EMAIL_PASS (never your real password)

### client/.env

```env
VITE_API_URL=http://localhost:5000/api
```

In production, replace with your Render backend URL:
```env
VITE_API_URL=https://your-render-app.onrender.com/api
```

---

## API Reference

**Base URL:** `http://localhost:5000/api`

All responses:
```json
{
  "success": true,
  "data": {},
  "message": "Human-readable message",
  "pagination": {}
}
```

### Endpoints

| Method | Endpoint | Description | Params |
|---|---|---|---|
| GET | /tasks | List all tasks | ?status= &priority= &category= &search= &sort= &page= &limit= |
| GET | /tasks/:id | Get single task | — |
| POST | /tasks | Create task | title, dueDate required |
| PUT | /tasks/:id | Update task | Any task fields |
| DELETE | /tasks/:id | Hard delete | — |
| PATCH | /tasks/:id/archive | Archive task | — |
| PATCH | /tasks/:id/restore | Restore from archive | — |
| PATCH | /tasks/:id/complete | Mark complete + email | — |
| GET | /tasks/analytics/summary | Aggregated analytics | — |
| PATCH | /tasks/reorder | Bulk reorder (DnD) | { orderedIds: [] } |
| GET | /api/health | Health check | — |

### Sort Values
| Value | Description |
|---|---|
| order | Manual DnD order (default) |
| newest | By createdAt descending |
| oldest | By createdAt ascending |
| dueDate | By due date ascending |
| priority | By priority descending |

### Task Object

```json
{
  "title": "String (required, max 150 chars)",
  "description": "String (max 2000 chars)",
  "category": "Work | Personal | Design | Development | Marketing | Research | Other",
  "priority": "Low | Medium | High | Critical",
  "status": "Pending | In Progress | Completed | Archived",
  "dueDate": "ISO 8601 date (required)",
  "userEmail": "Email address (for reminders)",
  "userName": "String",
  "reminderEnabled": "Boolean (default: false)",
  "order": "Number (DnD order)"
}
```

---

## Email System

TaskForge runs 4 automated cron jobs on the server:

| Job | Schedule | Description |
|---|---|---|
| 24hr Reminder | Every hour | Emails tasks due within 24h (reminderEnabled=true) |
| Overdue Alert | Every hour | Emails tasks past due date not yet completed |
| Daily Digest | 9:00 AM daily | Per-user summary of pending/in-progress/overdue |
| Weekly Report | 8:00 AM Sunday | Week's completions, active count, overdue count |

**Development mode:** If EMAIL_PASS is not set, emails are logged to the console. No SMTP credentials needed for local development.

### Email Templates

| Template | When Sent |
|---|---|
| reminder24hr.html | 24 hours before due date |
| overdue.html | Task is past due date |
| completed.html | Task marked complete via API |
| dailySummary.html | 9 AM daily cron |
| weeklyReport.html | Sunday 8 AM cron |

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| N | Open "New Task" modal |
| Esc | Close modal or dialog |
| / | Focus the search bar |
| D | Toggle dark / light mode |

Shortcuts are disabled while typing inside an input, textarea, or select.

---

## Deployment

### Step 1 — MongoDB Atlas

1. Create account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free M0 cluster
3. Network Access → Add IP: `0.0.0.0/0` (required for Render)
4. Database Access → Create user with Read/Write permissions
5. Connect → Drivers → Copy connection string
6. Replace `<password>` and set database name to `taskforge`

---

### Step 2 — Render (Backend)

1. Go to [render.com](https://render.com) → New → Web Service
2. Connect GitHub repo: `SadashivGawade321/tasskmaknager`
3. Configure:

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `node index.js` |
| Instance Type | Free |

4. Add Environment Variables in the Render dashboard:

```
PORT              = 5000
MONGO_URI         = (your Atlas connection string with /taskforge database)
EMAIL_USER        = youremail@gmail.com
EMAIL_PASS        = your_gmail_app_password
SMTP_HOST         = smtp.gmail.com
SMTP_PORT         = 587
CLIENT_URL        = https://your-vercel-app.vercel.app
NODE_ENV          = production
```

5. Deploy — copy your Render URL (e.g., `https://taskforge-api.onrender.com`)

---

### Step 3 — Vercel (Frontend)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import GitHub repo: `SadashivGawade321/tasskmaknager`
3. Configure:

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

4. Add Environment Variable:

```
VITE_API_URL = https://taskforge-api.onrender.com/api
```

5. Deploy 🚀

---

### Step 4 — Final CORS update

After Vercel gives you a URL, go back to Render and update:

```
CLIENT_URL = https://your-actual-vercel-url.vercel.app
```

Then trigger a redeploy on Render. Your app is live!

---

## Design System

TaskForge uses a Brutalist design language with bold borders, hard box-shadows, and raw typography.

### Color Palette

| Token | Value | Usage |
|---|---|---|
| --yellow | #FFD60A | Primary CTA, active nav, badges |
| --blue | #3A86FF | Info, In Progress status |
| --green | #06D6A0 | Success, Completed status |
| --red | #FF006E | Danger, Critical priority, Overdue |
| --orange | #FF8500 | High priority |
| --shadow | 5px 5px 0px #000 | Card depth (dark mode: yellow) |

### Typography
- Font: Space Grotesk (Google Fonts)
- Headings: font-weight 700-900
- Labels: text-transform uppercase + letter-spacing

### Component Rules
- Buttons press down on :active (translate + shadow collapse)
- Cards lift on :hover (translate -2px, larger shadow)
- All interactive elements have aria-label
- Modals trap focus and lock body scroll
- Dark mode shadow uses --yellow instead of --black

---

## Architecture Notes

- **No auth in v1** — Tasks are global. JWT/OAuth can be added with a User model + auth middleware. Architecture is auth-ready.
- **Thin controllers** — All business logic in taskService.js. Controllers are one-liners.
- **Optimistic UI** — Delete and reorder update UI instantly before API responds. Reverts on failure.
- **Cancellation tokens** — All useTasks fetch effects use a `cancelled` flag to prevent stale state updates.
- **Dev email fallback** — Empty EMAIL_PASS in development logs emails to console. No SMTP needed locally.

---

## Quality Checklist

- [x] Works on mobile (375px), tablet (768px), desktop (1280px+)
- [x] Renders correctly in light and dark mode
- [x] Loading skeleton → data / error / empty states on every async view
- [x] No hardcoded URLs — all read from env vars
- [x] API errors surface as toast notifications
- [x] Form validation prevents bad data reaching the API
- [x] Global Express error handler catches all unhandled errors
- [x] MongoDB compound indexes on status+dueDate, reminderEnabled+reminderSent+dueDate
- [x] Rate limiting: 200 requests per 15 minutes on all /api routes

---

## License

MIT © 2025 Sadashiv Gawade

---

Built with brutal efficiency — MERN · Brutalist Design · Ships Monday
