# Version 2 - Ride Status and State Machine Logic

Builds on [Version 1](../V1-Basic-CRUD) by giving rides a real lifecycle instead of just storing them.
See [`docs/V2_RIDE_STATUS_LOGIC_EXPLANATION.md`](../../docs/V2_RIDE_STATUS_LOGIC_EXPLANATION.md) for the full write-up.

## What's new in this version

- `RideStatus` enum: `REQUESTED -> ACCEPTED -> ONGOING -> COMPLETED`, with `CANCELLED` as a side branch
- `BusinessException` for invalid ride transitions (handled centrally, returns HTTP 400)
- Timestamps recorded for every transition: `requestedAt`, `acceptedAt`, `startedAt`, `completedAt`, `cancelledAt`
- Service-layer validation before every status change:
  - only a `REQUESTED` ride can become `ACCEPTED`
  - only an `ACCEPTED` ride can become `ONGOING`
  - only an `ONGOING` ride can become `COMPLETED`
  - a ride can only be cancelled from `REQUESTED` or `ACCEPTED`

## Endpoints

| Method | Path                  | Description                          |
|--------|-----------------------|---------------------------------------|
| POST   | `/riders`             | create a rider (unchanged from V1)     |
| GET    | `/riders`, `/riders/{id}` | read riders                       |
| POST   | `/drivers`            | create a driver (unchanged from V1)    |
| GET    | `/drivers`, `/drivers/{id}` | read drivers                     |
| POST   | `/rides/request`      | create a ride, starts as `REQUESTED`   |
| GET    | `/rides`, `/rides/{id}` | read rides                           |
| PATCH  | `/rides/{id}/accept?driverId=` | REQUESTED -> ACCEPTED         |
| PATCH  | `/rides/{id}/start`   | ACCEPTED -> ONGOING                    |
| PATCH  | `/rides/{id}/complete`| ONGOING -> COMPLETED                   |
| PATCH  | `/rides/{id}/cancel`  | REQUESTED/ACCEPTED -> CANCELLED        |

There's still no login/JWT at this stage, so `driverId` is passed explicitly as a query
parameter on accept instead of being resolved from a logged-in user (that arrives in Version 4/5).

## How to run

1. MySQL running locally with the credentials in `src/main/resources/application.properties`
   (auto-creates `ride_hailing_v2_db`).
2. From this folder: `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux).
3. The app starts on **port 8082**.

## Try it

```bash
curl -X POST http://localhost:8082/riders -H "Content-Type: application/json" \
  -d "{\"name\":\"Asha\",\"email\":\"asha@example.com\",\"phone\":\"9876543210\"}"

curl -X POST http://localhost:8082/drivers -H "Content-Type: application/json" \
  -d "{\"name\":\"Ravi\",\"email\":\"ravi@example.com\",\"phone\":\"9876500000\",\"vehicleNo\":\"MH12AB1234\",\"licenseNo\":\"LIC001\"}"

curl -X POST http://localhost:8082/rides/request -H "Content-Type: application/json" \
  -d "{\"pickupAddress\":\"Station Rd\",\"dropAddress\":\"Airport\",\"rider\":{\"id\":1}}"

curl -X PATCH "http://localhost:8082/rides/1/accept?driverId=1"
curl -X PATCH http://localhost:8082/rides/1/start
curl -X PATCH http://localhost:8082/rides/1/complete

# Trying to start an already-completed ride now correctly fails:
curl -X PATCH http://localhost:8082/rides/1/start
```
