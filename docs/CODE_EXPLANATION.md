# Code Explanation

## Application entry point

### `RideHailingBackendApplication.java`

Starts the Spring Boot application and triggers component scanning for controllers, services, repositories, configuration, and entities.

## Configuration and security

### `config/SecurityConfig.java`

Responsible for:

- enabling method security
- making JWT auth stateless
- allowing only register/login to stay public
- protecting all other APIs
- wiring the JWT filter before username/password auth

### `security/JwtService.java`

Responsible for:

- generating JWT tokens
- reading the email from a token
- validating expiry and token ownership

### `security/JwtAuthenticationFilter.java`

Responsible for:

- reading `Authorization: Bearer ...`
- validating the token
- loading the user from the database
- placing the authenticated user into Spring Security context

## Main entities

### `entity/UserAccount.java`

This is the shared identity table for login. It stores:

- name
- email
- phone
- encrypted password
- role

It implements `UserDetails`, so Spring Security can use it directly during authentication.

### `entity/Rider.java`

Minimal rider profile linked one-to-one with `UserAccount`.

### `entity/Driver.java`

Driver profile linked one-to-one with `UserAccount`. It adds:

- vehicle number
- license number
- availability
- current latitude/longitude
- service radius

### `entity/Ride.java`

Stores the entire ride lifecycle:

- pickup/drop address
- pickup/drop coordinates
- estimated metrics
- actual metrics
- timestamps
- final fare
- rider and driver relation
- status

### `entity/Payment.java`

Created only when a ride is completed. It stores the final amount, payment method, status, transaction reference, and ride relation.

## Repositories

### `repository/UserAccountRepository.java`

Used for login-related lookups such as `findByEmail`.

### `repository/RiderRepository.java` and `repository/DriverRepository.java`

Used to resolve the current authenticated user into a rider or driver profile.

### `repository/RideRepository.java`

Important jobs:

- checks if a rider already has an active ride
- checks if a driver already has an active ride
- loads rider/driver ride history
- filters nearby requested rides using SQL math on coordinates

### `repository/PaymentRepository.java`

Important jobs:

- fetch payment by ride id
- fetch rider-side payment history
- fetch driver-side payment history

## Service layer

### `service/AuthService.java`

Handles:

- rider registration
- driver registration
- password encryption
- JWT generation
- login
- current-user profile response

### `service/RiderService.java`

Handles:

- resolving the current rider
- rider self-profile
- rider ride history
- admin rider reads

### `service/DriverService.java`

Handles:

- resolving the current driver
- driver self-profile
- location update
- availability update
- nearby requested ride list
- driver ride history

### `service/RideService.java`

This is the core business service. It handles:

- ride request creation
- ride ownership checks
- driver acceptance rules
- ride start rules
- ride completion rules
- cancellation rules
- access validation for ride details

Important logic:

- rider creates ride as `REQUESTED`
- driver accepts only if available and within radius
- only assigned driver can start/complete
- payment is triggered only at completion

### `service/PaymentService.java`

Handles:

- fare calculation
- payment creation
- role-safe payment access
- rider/driver payment history

Fare formula:

```text
50 + (distanceKm * 12) + (durationMinutes * 2.5)
```

## Controllers

### `controller/AuthController.java`

Public authentication endpoints:

- `POST /auth/register/rider`
- `POST /auth/register/driver`
- `POST /auth/login`

Authenticated endpoint:

- `GET /auth/me`

### `controller/RiderController.java`

Rider endpoints:

- `GET /riders/me`
- `GET /riders/me/rides`

Admin endpoints:

- `GET /riders`
- `GET /riders/{id}`

### `controller/DriverController.java`

Driver endpoints:

- `GET /drivers/me`
- `GET /drivers/me/rides`
- `GET /drivers/me/nearby-requests`
- `PATCH /drivers/me/location`
- `PATCH /drivers/me/availability`

Admin endpoints:

- `GET /drivers`
- `GET /drivers/{id}`

### `controller/RideController.java`

Ride endpoints:

- `POST /rides`
- `GET /rides/{id}`
- `PATCH /rides/{id}/accept`
- `PATCH /rides/{id}/start`
- `PATCH /rides/{id}/complete`
- `PATCH /rides/{id}/cancel`
- `GET /rides` for admin

### `controller/PaymentController.java`

Payment endpoints:

- `GET /payments/my`
- `GET /payments/ride/{rideId}`
- `GET /payments`
- `GET /payments/{id}`

## DTOs and mapper

DTOs keep API responses clean and prevent sensitive data like encrypted passwords from leaking.

`mapper/ApiMapper.java` converts entities into:

- auth responses
- rider responses
- driver responses
- ride responses
- payment responses

## Exceptions

### `exception/BusinessException.java`

Used for business-rule violations such as invalid ride transitions or duplicate registrations.

### `exception/ResourceNotFoundException.java`

Used when a requested entity id does not exist.

### `exception/GlobalExceptionHandler.java`

Converts validation, auth, business, and not-found problems into structured JSON responses.
