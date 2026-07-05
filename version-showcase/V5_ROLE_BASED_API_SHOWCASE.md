# Version 5: Role-Based API

## Main functionality

- Rider-only, driver-only, authenticated, and admin-only endpoint protection

## What to show

- `src/main/java/com/ridehailing/config/SecurityConfig.java`
- `src/main/java/com/ridehailing/controller/RiderController.java`
- `src/main/java/com/ridehailing/controller/DriverController.java`
- `src/main/java/com/ridehailing/controller/PaymentController.java`
- `src/main/java/com/ridehailing/controller/RideController.java`

## Demo focus

- Show `@PreAuthorize` usage
- Explain that riders and drivers cannot call each other’s protected actions
