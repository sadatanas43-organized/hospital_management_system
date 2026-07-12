# Nightingale HMS — Backend

Express + MongoDB (Mongoose) REST API for the Hospital Management System.

## Folder structure

```
Backend/
├── config/
│   └── db.js                # connects to MongoDB using MONGO_URI + DB_NAME
├── controllers/              # all business logic, one file per resource
├── middlewares/
│   └── auth.middleware.js    # verifyToken + requireRole(role)
├── models/                    # one Mongoose schema/model per resource
├── routes/                    # thin routers, one file per resource
├── seed/
│   └── seed.js                # creates a first admin account for you
├── utils/
│   ├── generateToken.js       # signs JWTs
│   └── sendEmail.js           # sends emails via nodemailer
├── .env.example                # copy to .env and fill in real values
├── index.js                    # application entry point
└── package.json
```

Every single file above is commented line-by-line, explaining not just
*what* the code does but *why* — meant to be readable even if you have
never used Express before. Start with `index.js`, then look at any one
resource's `routes/*.routes.js` → `controllers/*.controller.js` →
`models/*.model.js` chain (e.g. `doctor.routes.js`) to see the same pattern
repeated for every resource.

## 1. Requirements

- Node.js 18+
- MongoDB running locally (`mongod`), OR a MongoDB Atlas connection string

## 2. Install dependencies

```bash
cd Backend
npm install
```

## 3. Configure environment variables

```bash
cp .env.example .env
```

Then open `.env` and fill in:
- `MONGO_URI` — defaults to `mongodb://localhost:27017/` (your local MongoDB)
- `DB_NAME` — the database name to use, defaults to `hospital_management_system`
- `JWT_SECRET` — any long random string
- `EMAIL_USER` / `EMAIL_PASS` — only needed for the "forgot password" email feature

You do **not** need to create any database files yourself — MongoDB and
Mongoose create the database and every collection automatically the first
time a document is saved.

## 4. (Optional) Create your first admin account

```bash
npm run seed
```

This creates one admin account (`adminID: 100`, password printed in the
terminal) so you have a way to log in for the first time. Safe to run more
than once.

## 5. Run the server

```bash
npm run dev     # with auto-restart on file changes (nodemon)
# or
npm start       # plain node
```

The API will be available at `http://localhost:5000` (or whatever `PORT`
you set in `.env`).

## API overview

| Base path        | Resource                     |
|-------------------|-------------------------------|
| `/admin`          | Admin accounts                |
| `/doctors`        | Doctor accounts                |
| `/nurses`         | Nurse accounts                 |
| `/patients`       | Patient records                |
| `/ambulances`     | Ambulances                     |
| `/appointments`   | Appointment bookings           |
| `/beds`           | Beds/rooms                     |
| `/payments`       | Payments                       |
| `/prescriptions`  | Prescriptions                  |
| `/reports`        | Medical reports                |
| `/hospitals`      | Dashboard summary counters     |

Each of `admin`, `doctors`, `nurses`, and `patients` supports:
`GET /`, `POST /register`, `POST /login`, `PATCH /:id`, `DELETE /:id`.

## What changed from the original version, and why

- **Passwords are now hashed with bcrypt** before being saved, and compared
  with `bcrypt.compare()` on login, instead of being stored and matched as
  plain text.
- **JWT secret and email credentials moved into `.env`** instead of being
  hard-coded in source files — the old version had a real Gmail
  password committed directly into `Admins.Route.js`.
- **Routes were split into `routes/` (URL wiring only) and `controllers/`
  (actual logic)** so each file is short and focused.
- **The four nearly-identical auth middlewares were merged into one**
  (`middlewares/auth.middleware.js`) with a `requireRole()` helper. They are
  available to protect routes but are not force-attached to every route, so
  you can decide as a team which routes should require login.
- **`/hospitals` now uses `countDocuments()`** instead of fetching every
  document just to read `.length`.
