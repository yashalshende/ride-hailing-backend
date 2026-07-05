# Version 3 - Payment Module and Fare Generation

Builds on [Version 2](../V2-Ride-Status-Logic) by connecting ride completion to automatic fare
calculation and payment creation. See
[`docs/V3_PAYMENT_MODULE_EXPLANATION.md`](../../docs/V3_PAYMENT_MODULE_EXPLANATION.md) for the full write-up.

## What's new in this version

- `Payment` entity, one-to-one with `Ride` (amount, method, status, transaction reference, created time)
- `PaymentMethod` (`CASH`, `UPI`, `CARD`) and `PaymentStatus` (`PENDING`, `SUCCESS`, `FAILED`) enums
- Fare formula: `fare = 50 + (distanceKm * 12) + (durationMinutes * 2.5)`
- Completing a ride now requires actual distance/duration/payment method, and automatically:
  1. calculates the fare
  2. creates a `Payment` record with a generated transaction reference
  3. stores `finalFare` on the ride
  4. frees the driver up (`available = true`) again
- Accepting a ride now also marks the driver `available = false` so the completion step has
  something meaningful to reverse

## Endpoints

All Version 2 endpoints remain, plus:

| Method | Path                    | Description                              |
|--------|-------------------------|--------------------------------------------|
| PATCH  | `/rides/{id}/complete?actualDistanceKm=&actualDurationMinutes=&paymentMethod=` | ONGOING -> COMPLETED + creates payment |
| GET    | `/payments`             | list all payments                          |
| GET    | `/payments/{id}`        | get one payment                            |
| GET    | `/payments/ride/{rideId}` | get the payment for a specific ride      |

## How to run

1. MySQL running locally with the credentials in `src/main/resources/application.properties`
   (auto-creates `ride_hailing_v3_db`).
2. From this folder: `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux).
3. The app starts on **port 8083**.

## Try it

```bash
curl -X POST http://localhost:8083/riders -H "Content-Type: application/json" \
  -d "{\"name\":\"Asha\",\"email\":\"asha@example.com\",\"phone\":\"9876543210\"}"

curl -X POST http://localhost:8083/drivers -H "Content-Type: application/json" \
  -d "{\"name\":\"Ravi\",\"email\":\"ravi@example.com\",\"phone\":\"9876500000\",\"vehicleNo\":\"MH12AB1234\",\"licenseNo\":\"LIC001\"}"

curl -X POST http://localhost:8083/rides/request -H "Content-Type: application/json" \
  -d "{\"pickupAddress\":\"Station Rd\",\"dropAddress\":\"Airport\",\"rider\":{\"id\":1}}"

curl -X PATCH "http://localhost:8083/rides/1/accept?driverId=1"
curl -X PATCH http://localhost:8083/rides/1/start
curl -X PATCH "http://localhost:8083/rides/1/complete?actualDistanceKm=10.5&actualDurationMinutes=22&paymentMethod=UPI"

curl http://localhost:8083/payments/ride/1
```
