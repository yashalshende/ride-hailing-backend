# Project Explanation

## What this project is

This project is a backend-only ride-hailing application inspired by Uber and Ola. It does not include a frontend. Instead, it exposes secured REST APIs for authentication, rider actions, driver actions, ride lifecycle management, and payments.

## What makes this version different

The earlier version was a learning project focused on CRUD and simple ride flow. This upgraded version behaves more like a real backend:

- users must register and login
- APIs are protected with JWT
- riders and drivers have different permissions
- ride status changes follow strict business rules
- drivers only see nearby ride requests
- payments are created automatically when rides are completed

## Core entities

### `UserAccount`

Stores shared login information:

- name
- email
- phone
- encrypted password
- role: `ROLE_RIDER`, `ROLE_DRIVER`, or `ROLE_ADMIN`

### `Rider`

Links a user account to a rider profile. A rider can create rides and view rider-side history.

### `Driver`

Links a user account to a driver profile. A driver stores:

- vehicle number
- license number
- current latitude
- current longitude
- availability
- service radius in kilometers

### `Ride`

This is the main business entity. It stores:

- pickup and drop addresses
- pickup and drop coordinates
- estimated distance and duration
- actual distance and duration
- final fare
- lifecycle timestamps
- rider and driver relationship
- ride status

### `Payment`

Created automatically when a ride is completed. It stores:

- fare amount
- payment method
- payment status
- transaction reference
- creation time

## Ride state machine

The ride lifecycle is controlled using `RideStatus`:

- `REQUESTED`
- `ACCEPTED`
- `ONGOING`
- `COMPLETED`
- `CANCELLED`

State flow:

1. Rider requests a ride.
2. Ride is saved as `REQUESTED`.
3. A nearby available driver accepts it.
4. Ride becomes `ACCEPTED`.
5. Assigned driver starts the trip.
6. Ride becomes `ONGOING`.
7. Assigned driver completes the trip.
8. Ride becomes `COMPLETED` and payment is created.

Alternative flow:

1. Rider requests a ride.
2. Rider cancels before the ride is ongoing.
3. Ride becomes `CANCELLED`.

## Important business validations

- One rider cannot create multiple active rides.
- A driver cannot accept a ride outside the driver's service radius.
- A driver cannot accept a ride while unavailable.
- A driver cannot accept a second active ride.
- Only the assigned driver can start or complete a ride.
- A ride cannot jump directly from `REQUESTED` to `ONGOING` or `COMPLETED`.
- An ongoing or completed ride cannot be cancelled by the rider.

## Security design

Authentication uses JWT:

1. User registers or logs in.
2. Server returns a JWT access token.
3. Client sends `Authorization: Bearer <token>` on protected requests.
4. Spring Security validates the token and loads the user.

Authorization is role-based:

- Rider endpoints are limited to rider accounts.
- Driver endpoints are limited to driver accounts.
- Some APIs are open to any authenticated owner.
- Admin-only read endpoints exist for full data access.

## Location-based ride discovery

Drivers do not see all requested rides. They only see rides inside their own service radius. The repository performs a simple coordinate-distance calculation in SQL so filtering happens before the data reaches the service layer.

## Payment logic

When a driver completes a ride:

1. Actual distance and duration are submitted.
2. Fare is calculated using base fare + distance charge + time charge.
3. Payment is created automatically.
4. Driver becomes available again.

Fare formula:

```text
50 + (distanceKm * 12) + (durationMinutes * 2.5)
```

## Why this project is useful

This project is a strong backend practice project because it combines:

- authentication and authorization
- entity relationships
- JPA queries
- role-based API design
- state machine thinking
- business validations
- transaction handling
- payment generation

## Final summary

This is now a more complete ride-hailing backend rather than a basic CRUD demo. It demonstrates how a real ride request moves through a secured backend system from booking to payment.
