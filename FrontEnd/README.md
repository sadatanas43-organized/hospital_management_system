# Nightingale HMS — Frontend

React (Create React App) + Redux frontend for the Hospital Management
System, talking to the Express backend in `../Backend`.

## What changed in this refactor

- **`src/api/axiosClient.js` is new.** Every API call used to be written
  with a full, hard-coded URL pointing at an old, no-longer-used cloud
  deployment, repeated in over twenty places across two Redux action files.
  Now there is one shared axios instance whose base URL comes from
  `REACT_APP_API_BASE_URL` in `.env` — change it in one place to point the
  whole app at a different backend.
- **`src/Redux/auth/action.js` and `src/Redux/Datas/action.js`** were
  rewritten to use `apiClient` instead of hard-coded URLs, with a
  line-by-line explanation of the Redux Thunk pattern at the top of each file.
- **`src/Redux/auth/reducer.js`** had a real bug fixed: the original
  `case A || B || C:` syntax does not do what it looks like — it silently
  only matched the first case. Rewritten using stacked `case` labels, which
  is the correct way to share one result across multiple action types.
- **`src/Redux/Datas/reducer.js`** had a bug where discharging a patient
  computed an updated `beds` array but never returned it, so the UI never
  reflected the change. Fixed.
- **`src/Routes/AllRoutes.jsx`** contained two lines of plain decorative
  text inside `<Routes>`, which React Router v6 does not allow as children
  of `<Routes>` (only `<Route>` elements are allowed) — this would throw a
  runtime error. Replaced with real JSX comments, and also wired up the
  previously-imported-but-unused `Check_Payment` page to a `/checkpayment` route.
- Every rewritten file has generous comments explaining *why*, not just *what*.

## 1. Install dependencies

```bash
cd FrontEnd
npm install
```

## 2. Configure the backend URL

```bash
cp .env.example .env
```

By default it points at `http://localhost:5000`, matching the Backend's
default port. Change `REACT_APP_API_BASE_URL` if your backend runs
somewhere else.

## 3. Run the app

```bash
npm start
```

Opens at `http://localhost:3000` and expects the backend (see `../Backend`)
to already be running.

## Project layout

```
src/
├── api/axiosClient.js     # single shared axios instance (backend base URL)
├── App.js                 # root component, renders <AllRoutes />
├── index.js                # entry point: Redux Provider + BrowserRouter
├── Routes/AllRoutes.jsx    # every URL path -> page component
├── Redux/
│   ├── store.js            # Redux store setup + localStorage persistence
│   ├── index.js             # combineReducers
│   ├── auth/                 # login/registration state
│   └── Datas/                 # everything else (beds, reports, appointments...)
├── Components/               # shared/reusable UI pieces
└── Pages/                     # one folder per screen, grouped by role
```
