# TS Advertising — Full-Stack Digital Agency Platform (MERN)

**Tagline:** *We Build Brands. We Create Digital Experiences.*  
**Instagram:** https://www.instagram.com/tsadvertising.in/

## Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router DOM, Axios, Framer Motion, Lucide React, React Hook Form, Zod
- **Backend:** Node.js, Express 5, Mongoose 9, JWT, bcryptjs, Helmet, CORS, Express Rate Limit, Express Validator, Multer, Cloudinary
- **Database:** MongoDB Atlas

## Project Structure
```text
ts-advertising/
├── backend/
│   ├── config/          # MongoDB Atlas connection (with DNS SRV fallback) & Cloudinary helper
│   ├── controllers/     # Auth, CRUD factory, Enquiries, Newsletter, Media, Search, SEO, Settings, Dashboard
│   ├── middleware/      # JWT auth, role authorization, error handler, validation, image upload
│   ├── models/          # 12 Mongoose schemas (User, Service, Client, Project, CaseStudy, Testimonial, Blog, Enquiry, TeamMember, Setting, NewsletterSubscriber, MediaAsset)
│   ├── routes/          # Modular REST API router
│   ├── scripts/seed.js  # Initial admin, 8 core services, starter blog insights, global settings
│   ├── validators/      # Express-validator request schemas
│   └── server.js        # Express entry point
└── frontend/
    ├── public/          # Official favicon.png, robots.txt, vercel.json
    └── src/
        ├── admin/       # Protected Admin CMS (/admin, /admin/login)
        ├── assets/      # Official TS Advertising horizontal & badge logos
        ├── components/  # Navbar, Footer, SearchModal, CostEstimator, SeoHead, Cards, FAQ
        ├── context/     # AuthContext, SiteContext
        ├── layouts/     # PublicLayout, AdminLayout
        ├── pages/       # Home, About, Services, Portfolio, Clients, Case Studies, Blog, Contact, Get a Quote
        └── services/    # Axios API client
```

## Local Setup

### Quick Start (Frontend + Backend Together)
Run from the project root (`ts-advertising/`):
```bash
npm run dev            # Starts Backend (http://localhost:5000) & Frontend (http://localhost:5173) together
```
Other handy root commands:
- `npm run install:all` — Installs dependencies for both `backend/` and `frontend/`
- `npm run seed` — Runs `backend` database seed script
- `npm run build` — Builds the `frontend` production bundle
- `npm start` — Runs Backend (`npm start`) & Frontend preview (`npm run preview`) together

### 1. Backend
```bash
cd backend
cp .env.example .env   # Configure MONGO_URI, JWT_SECRET, CLIENT_URL, and optional Cloudinary keys
npm install
npm run seed           # Seeds initial admin account, 8 services, starter blogs & global settings
npm run dev            # Runs API on http://localhost:5000
```

> **Note on Initial Admin Account:** `npm run seed` creates `admin@tsadvertising.in` (using `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` if provided). Change the password immediately after first login under **Admin → General Settings**.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev            # Runs Vite app on http://localhost:5173 (proxies /api -> localhost:5000)
```

## Key API Endpoints
- `GET /api/health` — Health check
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `PUT /api/auth/password`
- `GET /api/services`, `GET /api/services/:idOrSlug` (+ protected admin CRUD)
- `GET /api/clients`, `GET /api/clients/:idOrSlug` (+ protected admin CRUD)
- `GET /api/projects`, `GET /api/projects/:idOrSlug` (+ protected admin CRUD)
- `GET /api/case-studies`, `GET /api/case-studies/:idOrSlug` (+ protected admin CRUD)
- `GET /api/testimonials` (+ protected admin CRUD)
- `GET /api/blogs`, `GET /api/blogs/:idOrSlug` (+ protected admin CRUD)
- `GET /api/team` (+ protected admin CRUD)
- `POST /api/enquiries` (public Contact/Quote/Estimator lead capture) & `GET/PUT/DELETE /api/enquiries` (admin)
- `POST /api/newsletter/subscribe` & `GET/DELETE /api/newsletter` (admin)
- `GET /api/settings`, `PUT /api/settings` (admin)
- `GET /api/dashboard/overview` (admin)
- `POST /api/media/upload`, `GET /api/media`, `DELETE /api/media/:id` (admin)
- `GET /api/search?q=...` — Global search
- `GET /sitemap.xml` & `GET /robots.txt` — Dynamic SEO endpoints

## Deployment Guide
1. **MongoDB Atlas:** Whitelist Render outbound IPs (or `0.0.0.0/0`) and use your `ts_advertising` `MONGO_URI`.
2. **Backend (Render):**
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL), `SITE_URL`, `NODE_ENV=production`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
3. **Frontend (Vercel):**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Environment Variable: `VITE_API_URL=https://your-render-backend.onrender.com/api`
4. **SEO Recommendation:** For search indexing of dynamic slugs (`/services/:slug`, `/clients/:slug`, `/blog/:slug`), keep `sitemap.xml` submitted in Google Search Console or add Vite prerendering (`vite-ssg` / prerender middleware) when deploying static marketing pages.
