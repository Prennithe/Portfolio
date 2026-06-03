# Render Deployment (Backend) — PRENNITHE S G

Deploy the Express API to **Render** and connect it to **MongoDB Atlas**.

## 1) Prepare environment variables
In Render, create environment variables:

- `PORT` (e.g. `5000`)
- `MONGO_URI` (MongoDB Atlas connection string)

Also ensure:
- Your MongoDB Atlas IP access allows Render’s outgoing IPs (or allow access broadly for development).

## 2) Build/Start command
For a Node service using this repo:
- Start Command:
  - `npm start`

## 3) CORS
CORS is configured server-side to allow the Vercel frontend origin.

If you want to restrict origins further, update:
- `server/src/app.js` (CORS options)

## 4) Deploy
- Create a Web Service in Render
- Point it at the GitHub repository
- Set `Build Command` to:
  - `npm install`
- Set `Start Command` to:
  - `npm start`

