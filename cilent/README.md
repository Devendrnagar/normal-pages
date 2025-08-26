# Login + Register + Dashboard Full-Stack App

## Stack
- Frontend: Vite + React
- Backend: Node.js + Express + MongoDB

## Features
- User registration and login
- JWT authentication
- Protected dashboard route
- Shows user name and logout button after login

## Getting Started

### Backend
1. `cd server`
2. `npm install`
3. Set up MongoDB and update `.env` if needed
4. `npm run dev`

### Frontend
1. In project root: `npm install`
2. `npm run dev`

## API Endpoints
- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `GET /api/auth/dashboard` — Get user info (protected)
