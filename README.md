# Ride-Hailing Backend

## Demo Login Credentials

- Admin
  - Email: `admin@ridehailing.com`
  - Password: `Admin@123`
- Rider
  - Email: `demo.rider@ridehailing.com`
  - Password: `Rider@123`
- Driver
  - Email: `demo.driver@ridehailing.com`
  - Password: `Driver@123`

This project is a Spring Boot ride-hailing platform with an integrated React frontend. It includes JWT authentication, role-based access for riders, drivers, and admin users, ride state-machine rules, location-based ride discovery for drivers, automatic payment creation when a ride is completed, and a polished dashboard-style UI served directly by the backend.

## What the app supports

- Integrated frontend served from the same Spring Boot app on `http://localhost:8080`
- Landing page plus rider, driver, and admin dashboards
- Rider registration and login
- Driver registration and login
- Admin dashboard access
- JWT-protected APIs
- Role-based authorization
- Driver profile, availability, and live location updates
- Rider ride booking with pickup/drop coordinates
- Ride lifecycle: `REQUESTED -> ACCEPTED -> ONGOING -> COMPLETED` or `CANCELLED`
- Business validation so only the correct actor can move a ride forward
- Driver nearby ride discovery using service-radius matching
- Automatic fare calculation and payment creation on completion
- Rider/driver ride history
- Rider/driver payment history

## Tech stack

### Backend

- Java 21
- Spring Boot 3.5.3
- Spring Security
- JWT (`jjwt`)
- Spring Data JPA
- Spring Validation
- MySQL
- Maven
- Lombok

### Frontend

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Lucide React
- clsx
- class-variance-authority
- tailwind-merge

## Frontend architecture

- `frontend/src/main.jsx`: bootstraps the React app with `HashRouter`
- `frontend/src/App.jsx`: defines the frontend routes and shared session state
- `frontend/src/lib/api.js`: central fetch helper used for all backend API calls
- `frontend/src/lib/session.js`: stores JWT session data in `localStorage`
- `frontend/src/pages/`: page-level screens for landing, login, rider, driver, and admin
- `frontend/src/components/`: reusable UI pieces such as navbar, hero, cards, lists, forms, and buttons
- `frontend/vite.config.js`: builds the frontend into `src/main/resources/static`
- `src/main/resources/static/`: compiled frontend assets served by Spring Boot

## Recent frontend changes

- Added a React frontend that is bundled into Spring Boot static resources
- Introduced a premium dark UI with a consistent green accent system
- Added a responsive navbar with rider, driver, and admin navigation
- Added a structured landing page with hero section, live route card, and stat cards
- Split the frontend into reusable components, pages, lists, and forms
- Added rider, driver, and admin dashboards without changing backend APIs
- Added loading states, toast feedback, and improved accessibility focus states
- Improved typography using `Inter` and `Inter Tight`
- Added reduced-motion handling for users who prefer less animation

## Domain model

- `UserAccount`: shared login identity with role and hashed password
- `Rider`: rider profile linked to a user account
- `Driver`: driver profile linked to a user account, including vehicle, license, availability, coordinates, and service radius
- `Ride`: ride request and its lifecycle timestamps
- `Payment`: one-to-one payment created after completion

## Main business rules

- A rider can have only one active ride at a time.
- A ride starts as `REQUESTED` and has no driver yet.
- Only a logged-in driver can accept a ride.
- A driver can accept only rides inside the driver's service radius.
- A driver must be available and must not already have another active ride before accepting.
- Only the assigned driver can start or complete a ride.
- A ride must be `ACCEPTED` before it can become `ONGOING`.
- A ride must be `ONGOING` before it can become `COMPLETED`.
- Completing a ride calculates fare and creates a payment record.
- Riders can cancel only their own non-ongoing, non-completed rides.

## Security model

- Public endpoints:
  - `GET /`
  - `GET /index.html`
  - `GET /assets/**`
  - `POST /auth/register/rider`
  - `POST /auth/register/driver`
  - `POST /auth/login`
- Rider-only endpoints:
  - `GET /riders/me`
  - `GET /riders/me/rides`
  - `POST /rides`
  - `PATCH /rides/{id}/cancel`
- Driver-only endpoints:
  - `GET /drivers/me`
  - `GET /drivers/me/rides`
  - `GET /drivers/me/nearby-requests`
  - `PATCH /drivers/me/location`
  - `PATCH /drivers/me/availability`
  - `PATCH /rides/{id}/accept`
  - `PATCH /rides/{id}/start`
  - `PATCH /rides/{id}/complete`
- Authenticated endpoints:
  - `GET /auth/me`
  - `GET /rides/{id}`
  - `GET /payments/my`
  - `GET /payments/ride/{rideId}`
- Admin-only endpoints exist for full rider/driver/ride/payment listing, but no public admin registration endpoint is exposed by default.

## Fare calculation

The payment module uses:

```text
fare = 50 + (distanceKm * 12) + (durationMinutes * 2.5)
```

The final fare is rounded to 2 decimal places and stored on both the ride and payment record.

## Nearby ride discovery

Drivers can call `GET /drivers/me/nearby-requests` to see only `REQUESTED` rides within their own service radius. The repository uses a simple coordinate-distance approximation in SQL so that the filtering happens at the database level.

## Run locally

1. Make sure MySQL is running.
2. Update `src/main/resources/application.properties` if your database username/password is different.
3. Use a fresh database or let MySQL create the new one automatically.
4. Install frontend dependencies if needed:

```powershell
npm install
```

5. Build the frontend:

```powershell
npm run build
```

6. Run the full app:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend and frontend are then both available at:

```text
http://localhost:8080
```

Default database:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ride_hailing_app_db?createDatabaseIfNotExist=true
```

## Important migration note

This upgraded app changes the schema significantly from the earlier CRUD version. If you previously ran the old project, start with a fresh database or drop the old ride-hailing tables before launching this version.

## Quick test flow

1. Register a rider.
2. Register a driver with coordinates and service radius.
3. Login as rider from the UI or API and create a ride.
4. Login as driver from the UI or API and fetch nearby requests.
5. Accept the ride.
6. Start the ride.
7. Complete the ride with actual distance, duration, and payment method.
8. Fetch the payment using `GET /payments/ride/{rideId}` or view it in the dashboard.

## Frontend pages

- `/`: landing page with overview cards and live route showcase
- `/login`: login screen
- `/register/rider`: rider registration screen
- `/register/driver`: driver registration screen
- `/rider`: rider dashboard for booking and tracking rides
- `/driver`: driver dashboard for accepting and completing rides
- `/admin`: admin dashboard for riders, drivers, rides, and payments

Detailed request examples are in [docs/API_TESTING_WITH_POSTMAN.md](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/docs/API_TESTING_WITH_POSTMAN.md).

For a full setup plus Postman walkthrough, use [docs/RUN_AND_POSTMAN_FULL_GUIDE.md](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/docs/RUN_AND_POSTMAN_FULL_GUIDE.md).
