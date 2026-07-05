# Version 1 - Basic CRUD Foundation

Standalone, runnable snapshot of the ride-hailing backend at its very first stage: plain entities,
repositories, services, and controllers with no ride status flow, no security, and no payments yet.
See [`docs/V1_BASIC_CRUD_EXPLANATION.md`](../../docs/V1_BASIC_CRUD_EXPLANATION.md) for the full write-up.

## What's in this version

- `Rider`, `Driver`, `Ride` entities mapped straight to MySQL tables
- `RiderRepository`, `DriverRepository`, `RideRepository` (Spring Data JPA)
- Thin service layer (create / list / get-by-id)
- REST controllers exposing basic CRUD endpoints
- A ride is simply stored with a `status` string that defaults to `REQUESTED` — nothing enforces
  transitions yet (that arrives in Version 2)

## Endpoints

| Method | Path           | Description        |
|--------|----------------|---------------------|
| POST   | `/riders`      | create a rider       |
| GET    | `/riders`      | list all riders      |
| GET    | `/riders/{id}` | get one rider        |
| POST   | `/drivers`     | create a driver      |
| GET    | `/drivers`     | list all drivers     |
| GET    | `/drivers/{id}`| get one driver       |
| POST   | `/rides`       | create a ride record |
| GET    | `/rides`       | list all rides       |
| GET    | `/rides/{id}`  | get one ride         |

## How to run

1. Make sure MySQL is running locally with the credentials in `src/main/resources/application.properties`
   (it will auto-create the `ride_hailing_v1_db` schema).
2. From this folder:
   - Windows: `mvnw.cmd spring-boot:run`
   - macOS/Linux: `./mvnw spring-boot:run`
3. The app starts on **port 8081**.

## Try it

```bash
curl -X POST http://localhost:8081/riders \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Asha\",\"email\":\"asha@example.com\",\"phone\":\"9876543210\"}"

curl -X POST http://localhost:8081/drivers \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Ravi\",\"email\":\"ravi@example.com\",\"phone\":\"9876500000\",\"vehicleNo\":\"MH12AB1234\",\"licenseNo\":\"LIC001\"}"

curl -X POST http://localhost:8081/rides \
  -H "Content-Type: application/json" \
  -d "{\"pickupAddress\":\"Station Rd\",\"dropAddress\":\"Airport\",\"rider\":{\"id\":1}}"

curl http://localhost:8081/rides
```
