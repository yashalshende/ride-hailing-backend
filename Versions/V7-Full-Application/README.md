# Version 7 - Full Ride-Hailing Application Flow

This is the complete, integrated backend — an exact copy of the current
[`src/main/java/com/ridehailing`](../../src/main/java/com/ridehailing) source, just running as its
own standalone project on its own port/database. It combines everything from
[Version 6](../V6-Nearby-Driver-Matching) plus a few refinements that came with the final build-out.
See [`docs/V7_FULL_APPLICATION_FLOW_EXPLANATION.md`](../../docs/V7_FULL_APPLICATION_FLOW_EXPLANATION.md)
for the full write-up.

## What's combined here

- JWT authentication + role-based authorization (Versions 4-5)
- Ride state machine with full ownership checks (Versions 2, 5)
- Automatic fare calculation and payment creation on completion (Version 3)
- Nearby driver matching by radius (Version 6)
- Admin bootstrap on startup, DTO-based responses throughout, centralized exception handling

## Two small path refinements vs. earlier versions

- `POST /rides/request` (Versions 2-6) becomes plain `POST /rides` here — the same clean-up that
  happened in the real project once the API stabilized.
- `RideResponse`/`CreateRideRequest` add `estimatedDistanceKm`/`estimatedDurationMinutes` (the
  rider's upfront estimate) alongside the `actual*` fields captured at completion.

## Endpoints

See the root project's [README.md](../../README.md) and the [postman/](../../postman) collection for
the complete, up-to-date endpoint list — this version's controllers are identical to the ones at the
repository root.

## How to run

1. MySQL running locally with the credentials in `src/main/resources/application.properties`
   (auto-creates `ride_hailing_v7_db`, separate from the root project's `ride_hailing_app_db`).
2. From this folder: `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux).
3. The app starts on **port 8087**. A default admin account is created on first startup
   (`admin@ridehailing.com` / `Admin@123`).

## Try it

Use the same Postman collection at [`../../postman`](../../postman) (or the curl examples in the
other versions' READMEs) — just point requests at `http://localhost:8087` instead of `8080`.
