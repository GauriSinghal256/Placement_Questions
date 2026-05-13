# Placement Questions Portal

A modular MERN stack app for collecting student interview experiences, grouping questions by company, counting repeated questions, and exporting placement preparation data as PDF.

## Structure

- `server/` - Express, MongoDB, Mongoose API
- `client/` - React + Vite frontend

## Setup

1. Install dependencies:

```bash
npm install
npm run install:all
```

2. Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/placement_questions
CLIENT_URL=http://localhost:5173
```

3. Start MongoDB locally.

4. Run the app:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000/api`
