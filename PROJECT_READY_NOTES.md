# Project Ready Notes

Date: 2026-07-05

## Changes applied

- Fixed the JWT configuration typo in `src/main/resources/application.properties`.
- Cleaned duplicate and conflicting dependencies in `pom.xml`.
- Verified the app connects to MySQL with the configured `root` password and auto-creates/uses `ride_hailing_app_db`.
- Built the backend successfully with Maven and confirmed the app starts on port `8080`.
- Verified the full API flow works:
  - rider registration
  - driver registration
  - ride creation
  - nearby ride lookup
  - accept ride
  - start ride
  - complete ride
  - payment retrieval
- Updated the Postman collection so it now stores:
  - `riderToken` from rider register/login
  - `driverToken` from driver register/login
  - `rideId` from ride creation
- Added automatic default admin bootstrap for Postman testing.

## Important note for Postman

The auth API returns the JWT in the `accessToken` field. The updated Postman collection now captures that automatically, so you do not need to manually copy token values into collection variables.

## Default admin account

- Email: `admin@ridehailing.com`
- Password: `Admin@123`

The admin user is created automatically on startup if it does not already exist.

## Runtime logs

If you need startup logs for demo or troubleshooting, they are written to:

- `runtime/app.stdout.log`
- `runtime/app.stderr.log`
