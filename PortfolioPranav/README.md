# Pranav Dabade — Full Stack Developer Portfolio (MERN)

A MERN stack portfolio (**MongoDB, Express.js, React 19, Node.js, Tailwind CSS v4**).

## Structure

- `client/` — React + TypeScript + Vite + Tailwind CSS v4 frontend. Project screenshots are in `public/work/`, the photo and résumé in `public/portfolio/`.
- `server/` — Node.js + Express + Mongoose REST API, JWT admin auth, rate-limited contact submissions, and automatic database seeding.

## Quick Start

1. Configure `server/.env` (copied from `server/.env.example`) with your `MONGODB_URI` (local MongoDB or MongoDB Atlas) and `ADMIN_PASSWORD`.
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Seed the database (also runs automatically on server startup when collections are empty):
   ```bash
   npm run seed
   ```
4. Run both backend (`http://localhost:5000`) and frontend (`http://localhost:5173`):
   ```bash
   npm run dev
   ```

## Updating Content

Content lives in `server/src/data/defaultPortfolio.js` and `client/src/data/fallbackPortfolio.ts` (shown when the API is not running). Keep the two the same. To copy the projects and skills into an existing database without deleting anything:

```bash
npm run update-content
```

## Production Build

```bash
npm run build
npm start
```

When `client/dist` exists, Express serves the built React app and handles client-side routing alongside `/api/*`.

## API Endpoints

- `GET /api/health` — Server and MongoDB connection status
- `GET /api/portfolio` — Portfolio profile, projects, skills, experience, and education
- `POST /api/contact` — Save a contact inquiry to MongoDB
- `POST /api/auth/login` — Admin login returning a JWT
- `GET /api/auth/me` — Verify admin session
- `PUT /api/admin/profile` — Update profile (JWT required)
- `POST/PUT/DELETE /api/admin/{projects,skills,experience,education}` — Manage portfolio items (JWT required)
- `GET/PATCH/DELETE /api/admin/messages` — Manage contact inbox (JWT required)
