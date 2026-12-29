# RealEstate Platform

A full-stack real estate web application built with React, Node.js, Express, and MongoDB. Users can browse and filter properties, list their own properties with images, book property viewings, and manage their listings and appointments from a dashboard.

- **Live Demo**: https://realestate-platform-sable.vercel.app/
- **Repository**: https://github.com/rabit001/realestate-platform

## About the Project

This project was built as a full-stack web development project with separate `frontend` and `backend` applications. The backend provides a REST API with JWT authentication, MongoDB data storage, and ImageKit image uploads. The frontend is a React single-page application styled with Tailwind CSS.

## Features

### Implemented Features
- **Authentication**: User registration, login with JWT, protected routes, and password reset by email (`Nodemailer`).
- **Property Management**: Create, view, edit, and delete property listings with ownership checks so users can only modify their own listings.
- **Image Upload**: Upload up to 4 images per property (JPEG, PNG, WEBP, up to 5 MB each) stored on ImageKit.
- **Search & Filters**: Filter properties by location, property type (`Apartment`, `House`, `Villa`, `Plot`, `Commercial`), price range, area range, sorting, and pagination.
- **Appointments**: Book property viewings as a guest or logged-in user, view your appointments, and cancel them.
- **User Dashboard**: View your listed properties, appointments, and account summary.
- **Static Pages**: About, Contact (frontend demo form), Privacy Policy, and Terms & Conditions.
- **Optional AI Property Hub**: Feature-flagged AI search (`ENABLE_AI_HUB` / `VITE_ENABLE_AI_HUB`) using Firecrawl and OpenAI, disabled by default.

## Technologies Used

- **Frontend**: React 19, Vite, React Router, Tailwind CSS v4, Axios, Lucide React
- **Backend**: Node.js, Express 5, MongoDB, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, Multer, ImageKit, Nodemailer, Helmet, `express-rate-limit`

## Project Structure

```text
realestate-platform/
├── backend/
│   ├── config/          # Database, email, and ImageKit setup
│   ├── controllers/     # Route handlers (users, properties, appointments, AI)
│   ├── middleware/      # JWT auth and Multer upload middleware
│   ├── models/          # Mongoose schemas (User, Property, Appointment)
│   ├── routes/          # Express route definitions
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/          # robots.txt, sitemap.xml, favicon
    ├── src/
    │   ├── components/  # Navbar, Footer, ProtectedRoute
    │   ├── pages/       # Home, Properties, PropertyDetails, Dashboard, Auth, etc.
    │   └── services/    # Axios API client
    ├── .env.example
    ├── vercel.json
    └── package.json
```

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/rabit001/realestate-platform.git
   cd realestate-platform
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Environment Variables

Create `.env` files in both `backend/` and `frontend/` using the provided `.env.example` templates.

### Backend (`backend/.env`)
- `PORT` (e.g. `5000`)
- `MONGO_URI` (MongoDB / MongoDB Atlas connection string)
- `JWT_SECRET` (secret key for signing JWTs)
- `FRONTEND_URL` (frontend origin for CORS and password reset links, e.g. `http://localhost:5173`)
- `EMAIL_USER` (Gmail address for Nodemailer)
- `EMAIL_PASS` (Gmail app password)
- `IMAGEKIT_PRIVATE_KEY` (ImageKit private key for image uploads)
- `ENABLE_AI_HUB` (`false` by default)
- `FIRECRAWL_API_KEY` (optional, only if `ENABLE_AI_HUB=true`)
- `AI_API_KEY` (optional, only if `ENABLE_AI_HUB=true`)
- `AI_MODEL` (optional, defaults to `gpt-4o-mini`)

### Frontend (`frontend/.env`)
- `VITE_API_URL` (backend API base URL, e.g. `http://localhost:5000/api`)
- `VITE_ENABLE_AI_HUB` (`false` by default)

## Running the Project Locally

1. Start the backend server (from `backend/`):
   ```bash
   npm run dev
   ```
   *(Or `npm start` for production mode.)*

2. Start the frontend dev server (from `frontend/`):
   ```bash
   npm run dev
   ```

3. Build the frontend for production (from `frontend/`):
   ```bash
   npm run build
   ```

## API Overview

- **Users (`/api/users`)**: `POST /register`, `POST /login`, `GET /me`, `POST /forgot-password`, `POST /reset-password/:token`
- **Properties (`/api/properties`)**: `GET /`, `GET /:id`, `GET /my`, `POST /`, `PUT /:id`, `DELETE /:id`, `POST /:id/images`
- **Appointments (`/api/appointments`)**: `POST /guest`, `POST /`, `GET /my`, `PATCH /:id/cancel`
- **AI Hub (`/api/ai`)**: `POST /search` (returns `503` when `ENABLE_AI_HUB` is not `true`)

## Future Improvements

- Connect the Contact page form to a backend email/database endpoint.
- Add Buy/Rent listing type filtering and property amenities.
- Allow property owners to view and confirm/cancel appointments booked on their listings.
- Add automated unit and integration tests.

## Author

Rabit Mansuri
