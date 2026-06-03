# PRENNITHE S G — Premium MERN Portfolio

This is a production-ready MERN stack portfolio website.

- **Frontend**: React + Vite + Tailwind CSS + Framer Motion + React Router
- **Backend**: Node.js + Express + Mongoose (MongoDB Atlas)
- **Contact API**: `POST /api/contact` and `GET /api/contact`

## Prerequisites
- Node.js (LTS recommended)
- MongoDB Atlas account
- A Google/office SMTP provider is **not** required (no email sending included)

## Environment Variables

### Frontend (`client/.env`)
Copy from:
- `client/.env.example`

Required:
- `VITE_API_URL` (example: `https://your-render-backend.onrender.com`)

### Backend (`server/.env`)
Copy from:
- `server/.env.example`

Required:
- `PORT` (example: `5000`)
- `MONGO_URI` (MongoDB Atlas connection string)

## Local Development

### 1) Backend
```bash
cd server
npm install
npm run dev
```

### 2) Frontend
```bash
cd ../client
npm install
npm run dev
```

## Production Deployment
See deployment guides in:
- `client/README_VERCEL.md`
- `server/README_RENDER.md`

## Project Structure
- `client/` — frontend app
- `server/` — backend API

