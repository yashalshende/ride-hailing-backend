# Presentation Script

## Introduction

Hello everyone. Our project title is Ride-Hailing Backend.

## Problem statement

Modern ride-booking apps need a backend that can securely manage users, rides, drivers, and payments while enforcing real business rules.

## Solution

We built a Spring Boot backend-only application for a ride-hailing platform. Riders and drivers can register and log in with JWT authentication. Riders can request rides, drivers can discover nearby requests and accept them, and the system creates a payment automatically when the ride is completed.

## Tech stack

We used Java 21, Spring Boot, Spring Security, JWT, Spring Data JPA, MySQL, Maven, Lombok, and Postman.

## Core entities

The project has five main entities:

- UserAccount
- Rider
- Driver
- Ride
- Payment

## API flow

1. Rider registers and logs in.
2. Driver registers and logs in.
3. Rider creates a ride request.
4. Nearby available driver views the request and accepts it.
5. Assigned driver starts the ride.
6. Assigned driver completes the ride.
7. Payment is generated automatically.

## Ride state machine

The ride status flow is:

`REQUESTED -> ACCEPTED -> ONGOING -> COMPLETED`

We also support:

`CANCELLED`

## Security

This version includes JWT authentication and role-based access control:

- riders can create and manage their own rides
- drivers can only act on rides assigned to them
- protected endpoints require a valid token

## Nearby driver logic

Drivers do not see every ride request. They only see requested rides within their own service radius using coordinate-based filtering at the database level.

## Payment logic

After ride completion, the system calculates fare using:

`Fare = 50 + (distanceKm x 12) + (durationMinutes x 2.5)`

Then a payment record is created automatically.

## Learning outcomes

This project helped us practice:

- REST API design
- authentication and authorization
- entity relationships
- state-machine business logic
- JPA queries
- payment generation
- transaction handling

## Conclusion

This project is now a more realistic ride-hailing backend instead of a simple CRUD demo. It shows how booking, driver matching, ride flow, security, and payment can work together in one backend system.
