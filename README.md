# Ride-Hailing Platform

This project is a Spring Boot ride-hailing backend with a React frontend for riders, drivers, and admins. The frontend is now cleaned up for deployment while keeping the existing API contracts, ride lifecycle logic, and payment flow intact.

## Core flows

- Rider registration, sign-in, ride booking, status tracking, cancellation, and payment history
- Driver registration, sign-in, location updates, availability toggles, nearby ride discovery, ride acceptance, ride start, and ride completion
- Admin monitoring for riders, drivers, rides, and payments
- JWT authentication and role-based authorization
- Automatic payment creation after ride completion

## Stack

### Backend

- Java 21
- Spring Boot 3.5.3
- Spring Security
- Spring Data JPA
- MySQL
- Maven

### Frontend

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Lucide React

## Frontend structure

- `frontend/src/main.jsx`: boots the app with `BrowserRouter`
- `frontend/src/App.jsx`: route definitions and shared session state
- `frontend/src/lib/api.js`: central API request helper
- `frontend/src/lib/session.js`: local session persistence
- `frontend/src/pages/`: landing, auth, rider, driver, and admin screens
- `frontend/src/components/`: shared UI, lists, cards, and forms
- `frontend/vite.config.js`: dual build output for Spring integration and static hosting

## Environment variables

### Frontend

Create `frontend/.env` from `frontend/.env.example`.

```env
VITE_API_BASE_URL=
```

- Leave it empty when the frontend is served by Spring Boot on the same domain.
- Set it to your backend origin when the frontend is deployed separately, for example `https://api.example.com`.

### Backend

Important backend environment variables:

```env
DB_URL=jdbc:mysql://localhost:3306/ride_hailing_app_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
DB_USERNAME=root
DB_PASSWORD=your_password
JWT_SECRET=your_base64_secret
APP_CORS_ALLOWED_ORIGIN_PATTERNS=http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173
```

When the frontend is hosted on Vercel, Netlify, or Render, set `APP_CORS_ALLOWED_ORIGIN_PATTERNS` to your deployed frontend domain or domains.

## Run locally

1. Install frontend dependencies:

```powershell
npm install
```

2. Make sure MySQL is running and configured for the backend.

3. Build the integrated frontend bundle for Spring Boot:

```powershell
npm run build
```

4. Start the backend:

```powershell
.\mvnw.cmd spring-boot:run
```

5. Open the app:

```text
http://localhost:8080
```

## Static frontend deployment

Use this when deploying the frontend separately from the backend.

1. Set `VITE_API_BASE_URL` to the deployed backend origin.
2. Build the static frontend:

```powershell
npm run build:static
```

3. Publish the `frontend/dist` directory.
4. Configure the backend CORS origins with `APP_CORS_ALLOWED_ORIGIN_PATTERNS`.

### Netlify

- Build command: `npm run build:static`
- Publish directory: `frontend/dist`
- `netlify.toml` and `frontend/public/_redirects` already provide SPA routing support

### Vercel

- Build command: `npm run build:static`
- Output directory: `frontend/dist`
- `vercel.json` already provides SPA rewrite support

### Render Static Site

- Build command: `npm run build:static`
- Publish directory: `frontend/dist`
- Add a rewrite rule from `/*` to `/index.html`

## Spring Boot deployment

If you are deploying the full stack together, keep using:

```powershell
npm run build
```

That writes the frontend bundle into `src/main/resources/static`, and the Spring Boot app serves the same production UI.

## Frontend routes

- `/`
- `/login`
- `/register/rider`
- `/register/driver`
- `/rider`
- `/driver`
- `/admin`

The backend now forwards these routes to `index.html`, so direct refreshes work with `BrowserRouter`.

## Docker deployment

The project now includes a multi-stage `Dockerfile` that follows the same builder/runtime structure your professor shared.

Build the image:

```powershell
docker build -t ride-hailing-backend .
```

Run the container:

```powershell
docker run -p 8080:8080 `
  -e DB_URL="jdbc:mysql://host.docker.internal:3306/ride_hailing_app_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC" `
  -e DB_USERNAME="root" `
  -e DB_PASSWORD="your_password" `
  -e JWT_SECRET="your_base64_secret" `
  ride-hailing-backend
```

Notes:

- The Maven build now installs Node, runs `npm ci`, and builds the React frontend automatically inside the Docker build.
- The application now honors `PORT` first, then `SERVER_PORT`, which is important for container platforms such as Render.

## Quick validation flow

1. Register a rider.
2. Register a driver with a service radius and valid coordinates.
3. Sign in as the rider and create a ride.
4. Sign in as the driver and accept the nearby request.
5. Start and complete the ride.
6. Verify that a payment record appears automatically.

Detailed API examples are in [docs/API_TESTING_WITH_POSTMAN.md](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/docs/API_TESTING_WITH_POSTMAN.md) and [docs/RUN_AND_POSTMAN_FULL_GUIDE.md](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/docs/RUN_AND_POSTMAN_FULL_GUIDE.md).
