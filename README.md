# CampusReady

CampusReady is a full-stack MERN interview preparation platform with:
- JWT authentication (login, register, forgot/reset password)
- MCQ practice and timed tests
- Coding problem practice (JavaScript + Python editor)
- Interview experiences feed
- Admin panel for MCQs, coding problems, categories, users, feedback, and experiences

## Tech Stack

- Frontend: React 19, Vite, React Router 7, Axios
- Backend: Node.js, Express 5, MongoDB (Mongoose)
- Auth/Security: JWT, bcryptjs, helmet, rate limiting

## Project Structure

```text
CampusReady/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
    server.js
  frontend/
    src/
      api/
      components/
      contexts/
      pages/
  package.json
```

## Prerequisites

- Node.js 18+
- MongoDB connection string (local or Atlas)

## Environment Setup

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

## Install Dependencies

From repository root:

```bash
npm run install:all
```

Or manually:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

## Run the App (Backend + Frontend)

From repository root:

```bash
npm run dev
```

Available scripts:
- `npm run dev` -> starts frontend + backend concurrently
- `npm run dev:frontend` -> starts Vite frontend only
- `npm run dev:backend` -> starts backend only

Default URLs:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Database Seeding (Optional)

Only run if you intentionally want sample data:

```bash
npm run seed --prefix backend
npm run seed:questions --prefix backend
```

## Notes for Deployment/Collaboration

- Do not commit `.env` files or secrets.
- Keep branch/category/company content managed through Admin where possible.
- Dashboard/filter counts are dynamic and derived from live data/categories.

## License

Project-specific/private usage unless repository owner states otherwise.
