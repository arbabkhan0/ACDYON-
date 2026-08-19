# NaviQuest

A career navigation platform that helps developers, analysts, designers, and security professionals identify skill gaps, get a single highest-priority next focus recommendation, and follow a structured learning roadmap.

Built for the **Acdyon Technologies Frontend Challenge — Part 2: Premium Home Page.**

---

## Overview

NaviQuest is a full-stack application. The Home Page is a live, interactive product showcase backed by a real REST API and MongoDB database.

The primary product interaction is the **Career Explorer**: a keyboard-navigable career selector that fetches data on demand and renders per-career skill gap analysis, a next focus recommendation, and a phased roadmap — all from live API responses.

There are no fabricated testimonials, fake user counts, fake statistics, or fake partner logos anywhere in the application.

---

## Features

- **Sticky Glass Navbar** with responsive mobile menu (auto-closes on link selection, Escape key support)
- **Hero Section** with clear value proposition, dual working CTAs, and animated floating preview card on desktop
- **Features Grid** — 4 platform capability cards
- **Career Tracks Grid** — Live overview cards fetched from `GET /api/careers`
- **How It Works** — 3-step product explainer
- **Career Explorer** (primary interaction):
  - Keyboard-navigable radio group (`ArrowLeft` / `ArrowRight` / `Enter` / `Space`)
  - Per-career skill gap visualization with animated progress bars and colour-coded severity
  - Single next-focus recommendation per track
  - 5-stage phased learning roadmap
  - Full loading skeletons, error banners with Retry, empty DB state
- **Conversion CTA Section**
- **Responsive Footer**
- **`prefers-reduced-motion`** — all animations deactivate when OS reduced-motion setting is on
- **`:focus-visible`** — keyboard focus rings on every interactive element

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| React | 18 | UI component library |
| Vite | 5 | Development server & production bundler |
| Tailwind CSS | 3 | Utility-first styling with custom design tokens |
| Framer Motion | 11 | Micro-interactions, AnimatePresence, `useReducedMotion` |
| Lucide React | 0.383 | Tree-shaken icon library |
| Axios | 1.7 | HTTP client with proxy configuration |
| React Router | v6 | SPA routing |

### Backend

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| Node.js | 18+ | JavaScript runtime |
| Express | 4 | HTTP framework |
| MongoDB | 6+ | Document database |
| Mongoose | 8 | ODM with schema validation |
| Helmet | — | Security HTTP headers |
| express-rate-limit | — | API rate limiting (300 req / 15 min) |
| Morgan | — | HTTP request logger |
| dotenv | — | Environment variable loading |

---

## Project Structure

```
naviquest/
├── DECISIONS.md                # Design decisions & AI usage disclosure
├── README.md
├── .gitignore
├── client/                     # React frontend
│   ├── index.html
│   ├── vite.config.js          # Dev proxy & manual chunk splitting
│   ├── tailwind.config.js      # Custom design tokens
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css           # Design system & global styles
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── HeroSection.jsx
│       │   ├── FeaturesSection.jsx
│       │   ├── CareersSection.jsx
│       │   ├── CareerCard.jsx
│       │   ├── HowItWorksSection.jsx
│       │   ├── CareerExplorer.jsx  # Primary product interaction
│       │   ├── CTASection.jsx
│       │   ├── Footer.jsx
│       │   └── ApiStatusBanner.jsx # Dev-only API health indicator
│       ├── hooks/
│       │   ├── useCareers.js       # Fetches career list with retry
│       │   ├── useCareer.js        # Fetches single career by slug
│       │   └── useApiHealth.js     # Polls /api/health for status banner
│       ├── services/
│       │   ├── apiClient.js        # Configured Axios instance
│       │   └── careerService.js    # Career API calls
│       └── pages/
│           ├── HomePage.jsx
│           └── NotFoundPage.jsx
└── server/                     # Express REST API
    ├── server.js               # Entry point
    ├── .env.example
    ├── package.json
    ├── config/
    │   └── db.js               # Mongoose connection
    ├── controllers/
    │   ├── careerController.js
    │   └── healthController.js
    ├── middleware/
    │   ├── errorHandler.js     # Centralized sanitized error handling
    │   ├── notFound.js         # 404 catch-all
    │   ├── rateLimiter.js      # express-rate-limit setup
    │   └── validateSlug.js     # Regex param validation
    ├── models/
    │   └── Career.js           # Mongoose schema
    ├── routes/
    │   ├── careerRoutes.js
    │   └── healthRoutes.js
    ├── services/
    │   └── careerService.js    # DB query logic
    └── utils/
        └── seed.js             # Idempotent career data seeder
```

---

## Local Setup

### Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later
- **MongoDB** v6 running locally, or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account

---

### 1. Server Setup

```bash
cd naviquest/server

# Copy the example environment file
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/naviquest
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Install dependencies and seed the database:

```bash
npm install
npm run seed      # Inserts the 4 career tracks into MongoDB
```

---

### 2. Client Setup

```bash
cd naviquest/client
npm install
```

No `.env` file is required in development — Vite proxies all `/api/*` requests to `http://localhost:5000` automatically.

---

### 3. MongoDB Setup

**Local MongoDB:**
Make sure MongoDB is running on your machine:
```bash
mongod --dbpath /your/data/path    # Linux/Mac
# or start via MongoDB Compass / MongoDB service on Windows
```

**MongoDB Atlas:**
Replace `MONGODB_URI` in `server/.env` with your Atlas connection string:
```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/naviquest
```

---

## Running

Open two terminal windows:

**Terminal 1 — Backend:**
```bash
cd naviquest/server
npm run dev            # Starts Express on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd naviquest/client
npm run dev            # Starts Vite on http://localhost:5173
```

Open **`http://localhost:5173`** in your browser.

**Verify the backend:**
```
GET http://localhost:5000/api/health
```
Should return `{ "success": true, "database": "connected" }`.

---

## API Endpoints

| Method | Endpoint | Description | Response Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Service and database status check | `200`, `503` |
| `GET` | `/api/careers` | All career tracks (summary list, no roadmap) | `200`, `503` |
| `GET` | `/api/careers/:slug` | Full career detail with skill gaps and roadmap | `200`, `400`, `404`, `503` |

All responses use a consistent structure:

```json
// Success
{ "success": true, "count": 4, "data": [ ... ] }

// Error
{ "success": false, "message": "Sanitized description" }
```

---

## Deployment

### Frontend (Static Hosting)

1. Build the production bundle:
   ```bash
   cd naviquest/client
   npm run build          # Outputs to client/dist/
   ```
2. Set the environment variable before building:
   ```env
   VITE_API_URL=https://your-api-domain.com
   ```
3. Deploy `dist/` to **Vercel**, **Netlify**, **Cloudflare Pages**, or any static host.

### Backend (Node.js Host)

1. Deploy `naviquest/server/` to **Render**, **Railway**, **Fly.io**, or a VPS.
2. Set production environment variables on the host:
   ```env
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=mongodb+srv://...
   CLIENT_URL=https://your-frontend-domain.com
   ```
3. Run `npm run seed` once after deployment to populate the database.
4. Verify: `GET /api/health` should return `"database": "connected"`.

---

## Assignment Notes

This implementation covers **Part 2 — Premium Home Page** of the Acdyon Technologies Frontend Challenge.

The scope is a single-page, full-stack product showcase. It is not a complete SaaS platform. There is no user authentication, no user profiles, and no personalised career recommendations — those would be the logical next steps in a production build.

The product demonstration is real: the Career Explorer fetches live data from a running MongoDB database through a REST API. The skill gap percentages displayed in the UI are illustrative demo values (explicitly labelled), not statistics derived from real employment data.

---

## AI Usage

The full implementation — frontend components, backend server, Mongoose models, middleware, seed scripts, design tokens, and documentation — was written by an AI coding assistant (Antigravity, built on Claude) in response to detailed step-by-step task instructions provided by the developer.

**The developer's contributions were:**
- Writing all requirements and task specifications
- Reviewing all generated code before accepting it
- Making all architecture decisions: requiring a real backend API (no mocked data), prohibiting fake statistics and fake auth, specifying exact UX behaviour (skeletons, retry states, keyboard navigation, reduced-motion support)
- Rejecting and correcting specific AI outputs that caused build failures or violated requirements
- Running and testing the application locally

**The AI's contributions were:**
- Writing all source code
- Configuring the build toolchain and security middleware
- Resolving specific technical issues (wildcard Lucide imports, apostrophe parsing bugs in esbuild, duplicate declaration errors)
- Generating this documentation

This is disclosed honestly in accordance with the assignment's honesty requirement.
