# Trackly — Full-Stack Job Application Tracker

A MERN-style capstone project built to meet the Jobaaj Full Stack Web Development project brief. It lets a job seeker register, sign in, create and manage job applications, search/filter records, and view status totals.

## Stack

- **Frontend:** React 18, Vite, React Router, Context API, Axios, Lucide icons
- **Backend:** Node.js (ES modules), Express 4, express-validator, Helmet, CORS, rate limiting
- **Database:** MongoDB with Mongoose
- **Authentication:** bcrypt password hashing + signed JWT bearer tokens

## Live Demo

- **Frontend:** https://trackly-job-application-tracker.vercel.app
- **Backend API:** https://trackly-job-application-tracker.onrender.com/api
- **API Health:** https://trackly-job-application-tracker.onrender.com/api/health

## Demo Login

- **Email:** trackly.demo@example.com
- **Password:** Trackly1234

## Requirements covered

| Brief requirement | Implementation |
|---|---|
| Express REST API / CRUD | `GET/POST /api/jobs`, `PUT/DELETE /api/jobs/:id`; routes use `express.Router()` |
| JSON parsing, validation, error handling | `express.json`, `express-validator`, central error middleware |
| Authentication | Register/login, bcrypt (12 rounds), JWT, protected routes |
| User-owned records | Every read/update/delete is scoped to authenticated `user` ID |
| Database schema | `User` and `JobApplication` Mongoose models with relationship |
| React pages | Register, login, dashboard, add and edit application |
| Routing and global auth | React Router + Context API |
| Loading/error states | Loading, empty, validation and API error states |
| Dashboard | Status totals, status filters, company/role search |
| Responsive | Mobile and desktop layouts |
| GitHub hygiene | `.gitignore`, `.env.example`, setup/API documentation |
| Deployment guidance | Vercel/Netlify frontend and Render backend notes below |

## Prerequisites

- Node.js 20 LTS or newer (Node 20+ recommended)
- npm
- MongoDB Community Server running locally **or** a MongoDB Atlas connection string

## Run locally on macOS

1. Unzip the project and open Terminal in the `job-tracker` folder.
2. Install root helper and both app dependencies:

   ```bash
   npm install
   npm run install:all
   ```

3. Configure backend environment:

   ```bash
   cp server/.env.example server/.env
   ```

   Edit `server/.env`. For a local MongoDB server, the example URI works if MongoDB is running. For Atlas, replace `MONGODB_URI` with your Atlas connection string. Replace `JWT_SECRET` with a long random secret (at least 32 characters). Keep `.env` private; never commit it.

4. Configure frontend environment (optional for local default):

   ```bash
   cp client/.env.example client/.env
   ```

5. Start both services from the project root:

   ```bash
   npm run dev
   ```

6. Open **http://localhost:5173**. The API runs at **http://localhost:5000**. Health check: **http://localhost:5000/api/health**.
7. Create your own account on the Register page. No demo user or seeded fake application records are included.

### Start services separately

Backend terminal:

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Frontend terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## MongoDB setup

**Local MongoDB:** Install MongoDB Community Server for macOS and start the service. The configured database `job_tracker` is created automatically on first successful write.

**MongoDB Atlas:** Create a free cluster, create a database user, allow your current IP in Network Access, and copy the Node.js connection string. Put it in `server/.env` as `MONGODB_URI`. Do not put database credentials in frontend variables.

## API reference

All protected endpoints require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account (`name`, `email`, `password`) |
| POST | `/api/auth/login` | No | Login (`email`, `password`) |
| GET | `/api/auth/me` | Yes | Current user profile |
| GET | `/api/jobs` | Yes | List own applications; optional `status` and `search` query params |
| GET | `/api/jobs/stats` | Yes | Counts by status and total |
| POST | `/api/jobs` | Yes | Create application |
| PUT | `/api/jobs/:id` | Yes | Update own application |
| DELETE | `/api/jobs/:id` | Yes | Delete own application |

### Application fields

`company` (required), `role` (required), `status` (`Applied`, `Interview`, `Offer`, `Rejected`, `Wishlist`), `appliedDate`, `location`, `jobUrl`, `notes`.

Example create body:

```json
{
  "company": "Example Technologies",
  "role": "Frontend Engineer",
  "status": "Applied",
  "appliedDate": "2026-12-12T00:00:00.000Z",
  "location": "Remote",
  "jobUrl": "https://example.com/jobs/123",
  "notes": "Applied through company careers page"
}
```

## Security and implementation notes

- Passwords are hashed with bcryptjs; plaintext passwords are never stored.
- JWT secret is read from backend environment variables.
- Protected job queries are always scoped to the signed-in user, including update and delete operations.
- Helmet adds common HTTP security headers; API requests are rate limited.
- Input validation is applied to registration, login, and job creation; Mongoose validates persisted fields.
- `.env` files and dependencies are excluded by `.gitignore`.
- This is an educational capstone starter, not a formally audited production service. For production, add automated tests, refresh-token/session strategy, stronger observability, backups, and deployment-specific security review.

## Deployment outline

### Backend on Render

1. Push the repository to a public GitHub repository.
2. Create a Render **Web Service** from the repository.
3. Set root directory to `server` (or configure build/start commands from repository root).
4. Build command: `npm install`; start command: `npm start`.
5. Add environment variables: `NODE_ENV=production`, `MONGODB_URI`, a strong `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, and `CLIENT_URL` set to the deployed frontend origin.
6. Deploy and verify `/api/health`.

### Frontend on Vercel or Netlify

1. Import the same GitHub repository.
2. Set root directory to `client`.
3. Build command: `npm run build`; output directory: `dist`.
4. Add `VITE_API_URL=https://YOUR-BACKEND-DOMAIN/api`.
5. Deploy. Update backend `CLIENT_URL` to the exact deployed frontend origin and redeploy backend.

For a single-page app, configure the host to rewrite unknown frontend routes to `index.html` so React Router routes load on refresh.

## Suggested Git commit sequence

1. `chore: scaffold React and Express apps`
2. `feat: add MongoDB user and application models`
3. `feat: implement JWT authentication`
4. `feat: add protected job CRUD API`
5. `feat: build responsive React dashboard`
6. `feat: add search filters and status analytics`
7. `docs: add setup and deployment instructions`

## Project structure

```text
job-tracker/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Layout, protected route, reusable form
│       ├── context/        # Authentication Context API
│       ├── pages/          # Auth, dashboard, add/edit screens
│       └── services/       # Axios API client
├── server/                 # Express API
│   └── src/
│       ├── config/         # MongoDB connection
│       ├── controllers/    # Auth and job business logic
│       ├── middleware/     # JWT auth, validation, errors
│       ├── models/         # Mongoose schemas
│       └── routes/         # Express routers
├── docs/                   # Supporting documentation
└── README.md
```
