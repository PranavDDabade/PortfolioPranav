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
4. Run both backend (`http://localhost:5050`) and frontend (`http://localhost:5173`):
   ```bash
   npm run dev
   ```

## Updating Content

The public site reads its content from two files, with no API call:

- `client/src/content/site.ts`: headline, about, services, skills, experience, education and contact links
- `client/src/content/projects.ts`: project cards and case studies

`client/src/content/todo.ts` lists facts still to confirm for each project. `npm run dev` shows them at the bottom of the case study. The production build leaves them out.

Screenshots go in `client/public/work/` as `name.webp`, plus smaller copies named `name-480.webp`, `name-800.webp` and `name-1200.webp` for each width below the original's.

Colours, type, spacing and radius are defined in `client/src/styles/tokens.css`.

The admin page at `/admin` edits the MongoDB copy of the old content. Those edits do not change the public pages.

## Production Build

```bash
npm run build
npm start
```

After Vite finishes, `client/scripts/prerender.mjs` writes one complete HTML file per page, with its own title, description and share tags, plus `sitemap.xml` and `404.html`. When `client/dist` exists, Express serves those files alongside `/api/*`.

## API Endpoints

- `GET /api/health` — Server and MongoDB connection status
- `GET /api/portfolio` — Portfolio profile, projects, skills, experience, and education
- `POST /api/contact` — Save a contact inquiry to MongoDB
- `POST /api/auth/login` — Admin login returning a JWT
- `GET /api/auth/me` — Verify admin session
- `PUT /api/admin/profile` — Update profile (JWT required)
- `POST/PUT/DELETE /api/admin/{projects,skills,experience,education}` — Manage portfolio items (JWT required)
- `GET/PATCH/DELETE /api/admin/messages` — Manage contact inbox (JWT required)
