# JobHunt — Job Application Tracker

A complete job application tracking SaaS dashboard built with React, Vite, Bootstrap 5, and JSON Server.

## Tech Stack
- React + Vite (JavaScript)
- React Router DOM
- Axios
- JSON Server (mock REST API)
- Bootstrap 5 + Bootstrap Icons

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the mock backend (Terminal 1):
   ```bash
   npm run server
   ```
   This runs JSON Server on `http://localhost:5000` using `db.json`.

3. Start the frontend (Terminal 2):
   ```bash
   npm run dev
   ```
   Open the printed local URL (typically `http://localhost:5173`).

## Demo Account
A seed user is included in `db.json`:
- Email: `ava@example.com`
- Password: `password123`

Or register a brand new account from `/register`.

## Project Structure
See `src/components`, `src/pages`, `src/services`, and `src/context` for the organized codebase. `ApplicationForm.jsx` is shared between Add and Edit flows. All API calls live in `src/services/*.js` and go through Axios to JSON Server.

## Build for production
```bash
npm run build
npm run preview
```
