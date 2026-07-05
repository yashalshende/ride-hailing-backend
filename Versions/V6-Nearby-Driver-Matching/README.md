# Version 6 - Nearby Driver Matching and Radius Filtering

Builds on [Version 5](../V5-Role-Based-API) by replacing "just assign any driver" with location-aware
ride discovery. See
[`docs/V6_NEARBY_DRIVER_MATCHING_EXPLANATION.md`](../../docs/V6_NEARBY_DRIVER_MATCHING_EXPLANATION.md)
for the full write-up.

## What's new in this version

- `Driver` gains `currentLatitude`, `currentLongitude`, `serviceRadiusKm`
- `Ride` gains `pickupLatitude`, `pickupLongitude` (set when the rider requests a ride)
- A native SQL query (`RideRepository.findNearbyRequestedRidesForDriver`) filters `REQUESTED` rides
  to only those within a driver's service radius, using a straight-line coordinate approximation
  (`1 degree ~= 111km`) — good enough to demonstrate the concept without a maps API
- Drivers can now update their own location and availability, and fetch only the ride requests
  that are actually near them
- Accepting a ride now also checks that the ride falls inside the driver's radius (in addition to
  Version 5's availability + "no other active ride" checks)

## Endpoints

All Version 5 endpoints remain, plus:

| Method | Path                            | Role   | Description                              |
|--------|----------------------------------|--------|--------------------------------------------|
| GET    | `/drivers/me/nearby-requests`   | DRIVER | only `REQUESTED` rides inside my radius     |
| PATCH  | `/drivers/me/location`          | DRIVER | update my current lat/lng                   |
| PATCH  | `/drivers/me/availability`      | DRIVER | toggle my own availability                  |

`POST /rides/request` now also takes `pickupLatitude`/`pickupLongitude` alongside the address fields.

## How to run

1. MySQL running locally with the credentials in `src/main/resources/application.properties`
   (auto-creates `ride_hailing_v6_db`).
2. From this folder: `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux).
3. The app starts on **port 8086**.

## Try it

```bash
# Register a driver with a location and a 5km radius
curl -X POST http://localhost:8086/auth/register/driver -H "Content-Type: application/json" -d "{
  \"name\":\"Ravi\",\"email\":\"ravi@example.com\",\"phone\":\"9876500000\",\"password\":\"secret123\",
  \"vehicleNo\":\"MH12AB1234\",\"licenseNo\":\"LIC001\",
  \"currentLatitude\":18.5204,\"currentLongitude\":73.8567,\"serviceRadiusKm\":5.0
}"

# Rider requests a ride near that location
curl -X POST http://localhost:8086/rides/request -H "Authorization: Bearer $RIDER_TOKEN" \
  -H "Content-Type: application/json" -d "{
  \"pickupAddress\":\"Station Rd\",\"dropAddress\":\"Airport\",
  \"pickupLatitude\":18.5210,\"pickupLongitude\":73.8570
}"

# Driver only sees rides inside their radius
curl http://localhost:8086/drivers/me/nearby-requests -H "Authorization: Bearer $DRIVER_TOKEN"
```
