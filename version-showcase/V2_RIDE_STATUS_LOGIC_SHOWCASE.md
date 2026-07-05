# Version 2: Ride Status Logic

## Main functionality

- Ride lifecycle rules
- Controlled transitions:
  - `REQUESTED`
  - `ACCEPTED`
  - `ONGOING`
  - `COMPLETED`
  - `CANCELLED`

## What to show

- `src/main/java/com/ridehailing/enums/RideStatus.java`
- `src/main/java/com/ridehailing/service/RideService.java`

## Demo focus

- Show that the backend prevents invalid ride transitions
- Explain that only the correct actor can accept, start, complete, or cancel a ride
