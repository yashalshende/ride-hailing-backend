# UI Showcase Notes

Date: 2026-07-05

## What was added

- A frontend UI was added to the same Spring Boot project.
- The UI is served directly by the backend from `src/main/resources/static`.
- The frontend source lives in the `frontend` folder.
- The design follows a shadcn-style layout with clean cards, badges, tables, and dashboard sections.

## Main pages

- `/`:
  Landing page
- `/#/login`:
  Login page
- `/#/register/rider`:
  Rider registration
- `/#/register/driver`:
  Driver registration
- `/#/rider`:
  Rider dashboard
- `/#/driver`:
  Driver dashboard
- `/#/admin`:
  Admin dashboard

## What each page shows

- Rider dashboard:
  Profile, create ride form, ride history, payment history
- Driver dashboard:
  Profile, nearby ride requests, location update, availability toggle, ride actions, payment history
- Admin dashboard:
  All riders, all drivers, all rides, all payments

## Admin login

- Email: `admin@ridehailing.com`
- Password: `Admin@123`

## Frontend commands

- Development:
  `npm run dev`
- Production build to Spring static files:
  `npm run build`

## Current live app

- Backend + UI URL:
  `http://localhost:8080`
