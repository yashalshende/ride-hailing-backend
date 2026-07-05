# Version 5 - Role-Based APIs and Ownership Rules

Builds on [Version 4](../V4-JWT-Authentication) by adding *authorization* on top of authentication:
now that the backend knows who a user is, it also enforces what that user is allowed to do. See
[`docs/V5_ROLE_BASED_API_EXPLANATION.md`](../../docs/V5_ROLE_BASED_API_EXPLANATION.md) for the full write-up.

## What's new in this version

- `AppRole` gains `ROLE_ADMIN`; `AdminBootstrapConfig` seeds a default admin account on startup
  (`admin@ridehailing.com` / `Admin@123` by default — see `application.properties`)
- `@EnableMethodSecurity` + `@PreAuthorize` on every controller method, restricting each endpoint
  to the roles that should be able to call it
- Ownership checks in the service layer: a rider can only see/cancel their own rides and payments,
  a driver can only start/complete rides assigned to them, an admin can see everything
- Entities are no longer returned directly — proper response DTOs (`RiderResponse`,
  `DriverResponse`, `RideResponse`, `PaymentResponse`) plus an `ApiMapper` component replace the raw
  entity payloads used in Versions 1-4
- `/rides/request` now takes a small `CreateRideRequest` DTO instead of a raw `Ride` entity

## Endpoints

| Method | Path                          | Role(s)              | Description                         |
|--------|-------------------------------|-----------------------|---------------------------------------|
| GET    | `/auth/me`                    | any authenticated     | current user's profile                 |
| GET    | `/riders/me`                  | RIDER                 | own rider profile                      |
| GET    | `/riders/me/rides`            | RIDER                 | own ride history                       |
| GET    | `/riders`, `/riders/{id}`     | ADMIN                 | list/inspect any rider                 |
| GET    | `/drivers/me`                 | DRIVER                | own driver profile                     |
| GET    | `/drivers/me/rides`           | DRIVER                | own ride history                       |
| GET    | `/drivers`, `/drivers/{id}`   | ADMIN                 | list/inspect any driver                |
| POST   | `/rides/request`              | RIDER                 | request a ride                         |
| GET    | `/rides/{id}`                 | owner rider/driver or ADMIN | ride detail with ownership check |
| GET    | `/rides`                      | ADMIN                 | list every ride                        |
| PATCH  | `/rides/{id}/accept`          | DRIVER                | accept (as the logged-in driver)       |
| PATCH  | `/rides/{id}/start`           | DRIVER (assigned only)| start                                   |
| PATCH  | `/rides/{id}/complete`        | DRIVER (assigned only)| complete + auto payment                |
| PATCH  | `/rides/{id}/cancel`          | RIDER (owner only)    | cancel                                  |
| GET    | `/payments/my`                | any authenticated     | own payment history                    |
| GET    | `/payments`, `/payments/{id}` | ADMIN                 | list/inspect any payment               |
| GET    | `/payments/ride/{rideId}`     | owner rider/driver or ADMIN | payment for a specific ride      |

Note that `acceptRide`/`startRide`/`completeRide` now resolve "the driver" from the JWT principal
instead of a `driverId` query parameter — that manual parameter from Versions 2-4 is gone now that
the backend can trust the token.

## How to run

1. MySQL running locally with the credentials in `src/main/resources/application.properties`
   (auto-creates `ride_hailing_v5_db`).
2. From this folder: `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux).
3. The app starts on **port 8085**. A default admin account is created on first startup.

## Try it

```bash
# Register + log in as rider and driver (see Version 4's README for the exact calls), then:

# A driver cannot call a rider-only endpoint even though they're logged in:
curl -i http://localhost:8085/rides/request -X POST -H "Authorization: Bearer $DRIVER_TOKEN" \
  -H "Content-Type: application/json" -d "{\"pickupAddress\":\"A\",\"dropAddress\":\"B\"}"
# -> 403 Forbidden

# As the admin, list everyone:
curl http://localhost:8085/riders -H "Authorization: Bearer $ADMIN_TOKEN"
curl http://localhost:8085/drivers -H "Authorization: Bearer $ADMIN_TOKEN"
```
