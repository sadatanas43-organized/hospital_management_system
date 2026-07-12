# Nightingale HMS — Hospital Management System

A full-stack Hospital Management System: React frontend, Express + MongoDB
backend. Supports four roles — Admin, Doctor, Nurse, and Patient — covering
appointments, beds/rooms, ambulances, prescriptions, medical reports, and
payments.

## Developed by

- **Sayed Anas Sadat**
- **Mostafa Zarin**
- **Mohammad Omar Masoudi**

## Project structure

```
Hospital_Management_System/
├── Backend/    # Express + MongoDB REST API (see Backend/README.md)
└── FrontEnd/   # React + Redux client (see FrontEnd/README.md)
```

## Quick start

You need two terminals — one for each half of the app — plus a MongoDB
server running locally.

**Terminal 1 — Backend**
```bash
cd Backend
npm install
cp .env.example .env      # then edit .env if needed
npm run seed               # optional: creates your first admin login
npm run dev
```

**Terminal 2 — Frontend**
```bash
cd FrontEnd
npm install
cp .env.example .env
npm start
```

The frontend opens at `http://localhost:3000` and talks to the backend at
`http://localhost:5000` by default.

## Database

This project uses your own local MongoDB instance:

```
MONGO_URI=mongodb://localhost:27017/
```

You do not need to create any database files by hand. MongoDB (via
Mongoose) automatically creates the database and every collection the
first time a document is saved — running `npm run seed` in `Backend/` (or
simply registering your first admin/doctor/nurse/patient through the app)
is enough to get started. See `Backend/README.md` for full details on the
`DB_NAME` setting and what the seed script does.

## What this refactor changed, and why

This codebase was reorganized with two goals: make the **Express backend**
easy to read for someone who has never used Express before, and fix real
bugs found along the way while keeping the app's behaviour otherwise the
same. Full details live in each half's own README, but in short:

**Backend**
- Split each resource into `models/` (data shape) → `controllers/`
  (business logic) → `routes/` (URL wiring), instead of one large file per
  resource mixing all three together.
- Passwords are now hashed with bcrypt before being saved, and checked with
  `bcrypt.compare()` on login, instead of being stored and compared as
  plain text.
- Secrets (JWT key, email credentials) moved out of source code and into a
  `.env` file, which is excluded from version control.
- The four nearly-identical auth middlewares were merged into one reusable
  `middlewares/auth.middleware.js`.
- Every file has extensive comments explaining what each part does and why.

**Frontend**
- Introduced a single shared API client (`src/api/axiosClient.js`) instead
  of ~20 copies of a hard-coded, outdated backend URL scattered across two
  Redux action files.
- Fixed a Redux reducer bug where multiple login action types were meant
  to share one case but silently didn't (`case A || B || C` doesn't work
  the way it looks like it should in JavaScript).
- Fixed a bug where discharging a patient updated a local variable that
  was never returned from the reducer, so the UI never actually reflected
  the discharge.
- Fixed a page-crashing bug in the router: plain text (used as a section
  divider) was placed directly inside `<Routes>`, which React Router v6
  does not allow.
