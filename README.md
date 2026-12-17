# Trackly — Full-Stack Job Application Tracker

A MERN-style full-stack job application tracking platform that helps job seekers manage applications, track interview progress, search and filter records, and monitor application statistics through a centralized dashboard.

## Live Demo

- **Live Frontend (Vercel):** https://trackly-job-application-tracker.vercel.app
- **Live Backend API (Render):** https://trackly-job-application-tracker.onrender.com/api
- **API Health Check:** https://trackly-job-application-tracker.onrender.com/api/health

## Demo Login

Use the following credentials to explore the application without creating a new account.

- **Email: trackly.demo@example.com
- **Password:** Trackly1234

> Note: Replace these placeholders with credentials from a successfully created and tested demo account before submitting the project.

## Features

- User registration and login.
- Secure password hashing and JWT authentication.
- Create, read, update, and delete job applications.
- Search applications by company and job role.
- Filter applications by status.
- Dashboard with application status statistics.
- User-specific application management.
- Responsive interface for desktop and mobile.
- Form validation and centralized API error handling.

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Context API, Axios, Lucide icons.
- **Backend:** Node.js (ES modules), Express 4, express-validator, Helmet, CORS, rate limiting.
- **Database:** MongoDB with Mongoose.
- **Authentication:** bcrypt password hashing + signed JWT bearer tokens.

## Requirements Covered

| Brief requirement | Implementation |
|---|---|
| Express REST API / CRUD | GET/POST /api/jobs, PUT/DELETE /api/jobs/:id using express.Router() |
| JSON parsing and validation | express.json, express-validator |
| Centralized error handling | Central error middleware with JSON parsing errors returning HTTP 400 |
| Authentication | Registration, login, bcrypt password hashing and JWT |
| User-owned records | All job operations are scoped to authenticated user ID |
| Database schema | User and JobApplication Mongoose models |
| React pages | Register, login, dashboard, add and edit application |
| Routing and global auth | React Router + Context API |
| Loading/error states | Loading, empty, validation and API error states |
| Dashboard | Status totals, search and status filters |
| Responsive design | Mobile and desktop layouts |
| GitHub hygiene | .gitignore, .env.example and documentation |
| Deployment | Vercel frontend and Render backend |

## Prerequisites

- Node.js 20 LTS or newer.
- npm.
- MongoDB Community Server or MongoDB Atlas connection string.

## Run Locally on macOS

1. Unzip the project and open Terminal in the `job-tracker` folder.

2. Install root helper and application dependencies:

   ```bash
   npm install
   npm run install:all
   ```

3. Configure backend environment:

   ```bash
   cp server/.env.example server/.env
   ```

   Edit `server/.env`.

   Configure:
   - MONGODB_URI
   - JWT_SECRET
   - JWT_EXPIRES_IN
   - CLIENT_URL

   Use a strong random JWT secret of at least 32 characters. Never commit `.env` files.

4. Configure frontend environment (optional for local defaults):

   ```bash
   cp client/.env.example client/.env
   ```

5. Start both services:

   ```bash
   npm run dev
   ```

6. Open the frontend:

   **http://localhost:5173**

   Local backend API:

   **http://localhost:5001**

   Local API health check:

   **http://localhost:5001/api/health**

7. Register an account or use the verified demo credentials above.

### Start Services Separately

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

## MongoDB Setup

**Local MongoDB:**

Install MongoDB Community Server for macOS and start the service. The configured `job_tracker` database is created automatically on the first successful write.

**MongoDB Atlas:**

1. Create a free MongoDB Atlas cluster.
2. Create a database user.
3. Configure Network Access.
4. Copy the Node.js connection string.
5. Add it to `server/.env` as `MONGODB_URI`.

Never expose database credentials in frontend environment variables.

## API Reference

All protected endpoints require:

```http
Authorization: Bearer <JWT>
```

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | User login |
| GET | `/api/auth/me` | Yes | Current user profile |
| GET | `/api/jobs` | Yes | List own applications |
| GET | `/api/jobs/stats` | Yes | Application statistics |
| POST | `/api/jobs` | Yes | Create application |
| PUT | `/api/jobs/:id` | Yes | Update own application |
| DELETE | `/api/jobs/:id` | Yes | Delete own application |

### Application Fields

- `company` (required)
- `role` (required)
- `status` (Applied, Interview, Offer, Rejected, Wishlist)
- `appliedDate`
- `location`
- `jobUrl`
- `notes`

Example create request:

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

## Error Handling

The backend uses centralized error-handling middleware to return consistent JSON error responses.

- Invalid JSON request bodies return HTTP 400 Bad Request.
- Validation errors return appropriate client error responses.
- Authentication failures return HTTP 401 Unauthorized.
- Missing resources return HTTP 404 Not Found.
- Unexpected server errors return HTTP 500 Internal Server Error.

Example invalid JSON response:

```json
{
  "message": "Invalid JSON format"
}
```

## Security and Implementation Notes

- Passwords are hashed using bcryptjs with 12 salt rounds.
- Plaintext passwords are never stored.
- JWT secret is read from backend environment variables.
- Protected routes verify JWT tokens.
- Job queries, updates and deletions are scoped to the authenticated user.
- Helmet adds common HTTP security headers.
- API requests are rate limited.
- Input validation is applied to registration, login and job creation.
- Mongoose validates persisted database fields.
- `.env` files and dependencies are excluded through `.gitignore`.

This is an educational capstone project and has not undergone a formal production security audit.

## Deployment

### Backend — Render

Live backend:

https://trackly-job-application-tracker.onrender.com

1. Push the repository to GitHub.
2. Create a Render Web Service.
3. Set the root directory to `server`.
4. Build command: `npm install`.
5. Start command: `npm start`.
6. Configure the following environment variables:

   - `NODE_ENV=production`
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN=7d`
   - `CLIENT_URL=https://trackly-job-application-tracker.vercel.app`

7. Deploy and verify:

   `/api/health`

### Frontend — Vercel

Live frontend:

https://trackly-job-application-tracker.vercel.app

1. Import the GitHub repository into Vercel.
2. Set the root directory to `client`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Configure:

   ```env
   VITE_API_URL=https://trackly-job-application-tracker.onrender.com/api
   ```

6. Deploy the frontend.
7. Ensure the backend `CLIENT_URL` matches the deployed frontend origin.

For React Router, configure SPA rewrites so direct navigation and page refreshes work correctly.

## Suggested Git Commit Sequence

The following sequence describes logical development stages:

1. `chore: scaffold React and Express apps`
2. `feat: add MongoDB user and application models`
3. `feat: implement JWT authentication`
4. `feat: add protected job CRUD API`
5. `feat: build responsive React dashboard`
6. `feat: add search filters and status analytics`
7. `fix: improve JSON parsing error handling`
8. `docs: add setup and deployment instructions`

## Project Structure

```text
job-tracker/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── context/        # Authentication Context API
│       ├── pages/          # Login, register, dashboard
│       └── services/       # Axios API client
│
├── server/                 # Express backend
│   └── src/
│       ├── config/         # MongoDB connection
│       ├── controllers/    # Business logic
│       ├── middleware/     # Authentication and errors
│       ├── models/         # Mongoose schemas
│       └── routes/         # Express routers
│
├── docs/                   # Supporting documentation
├── package.json
└── README.md
```

## Future Improvements

- Automated unit and integration testing.
- Refresh-token and session management.
- Better monitoring and observability.
- Database backups.
- Additional security improvements.
