# Version 6: Nearby Driver Matching

## Main functionality

- Drivers can see only ride requests inside their service radius
- Matching is done using ride pickup coordinates and current driver location

## What to show

- `src/main/java/com/ridehailing/repository/RideRepository.java`
- `src/main/java/com/ridehailing/service/DriverService.java`
- `src/main/java/com/ridehailing/entity/Driver.java`

## Demo focus

- Show `GET /drivers/me/nearby-requests`
- Explain the SQL-based filtering using distance approximation
