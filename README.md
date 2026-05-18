# GoalSphere Enterprise Performance Management System ->https://goal-management-system.vercel.app/login

A modern enterprise-grade Goal Management and KPI Tracking Platform built for organizations to digitally manage employee goals, quarterly reviews, approvals, analytics, and performance reporting.

---

# Live Problem Statement

Organizations often manage employee goals manually using:
- spreadsheets
- emails
- offline review systems

This creates:
- lack of accountability
- poor performance visibility
- delayed approvals
- difficult quarterly reviews
- no centralized KPI tracking

GoalSphere solves this problem through a centralized enterprise performance management platform.

---

# Key Features

## Employee Module
- Create goals
- Add KPI targets
- Assign weightage
- Quarterly check-ins
- Achievement tracking
- Progress monitoring

---

## Manager Module
- Review employee goals
- Approve / Reject goals
- Team performance tracking
- KPI supervision dashboard
- Goal approval workflow

---

## Reports & Analytics
- KPI summary dashboard
- Quarterly performance reports
- Progress tracking analytics
- Export-ready reporting system
- Goal completion overview

---

## Authentication & Security
- Role-based login system
- Protected routes
- JWT Authentication
- Employee / Manager / Admin access control

---

# BRD Requirements Covered

| Feature | Status |
|---|---|
| Goal Creation |  |
| Goal Weightage Validation | |
| Quarterly Check-ins |  |
| KPI Progress Tracking |  |
| Manager Approval Workflow |  |
| Role-based Access | |
| Reports Dashboard |  |
| Analytics Dashboard | |
| Goal Status Tracking | |
| Responsive UI |  |

---

# Tech Stack

## Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Lucide React Icons
- Axios

---

## Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

# System Architecture

```text
Frontend (React + Tailwind)
        ↓
REST API Layer (Express.js)
        ↓
MongoDB Database

# Folder Structure

GoalSphere/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md

#Clone Repository
git clone https://github.com/your-username/goalsphere-enterprise-portal.git

# Frontend Setup
cd frontend
npm install
npm run dev

# Backend Setup
cd backend
npm install
npm run server
