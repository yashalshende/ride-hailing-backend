# Version 2 - Ride Status and State Machine Logic

## What Version 2 means

Version 2 upgrades the project from a simple data-storage backend into a backend that understands ride flow.

In a real ride-hailing app, a ride cannot move randomly. It must follow a proper order. This version introduces that rule-based flow using a state machine idea.

## Main objective

Control the lifecycle of a ride using status values and validations.

## Ride statuses introduced

- `REQUESTED`
- `ACCEPTED`
- `ONGOING`
- `COMPLETED`
- `CANCELLED`

## Main state flow

Normal ride flow:

`REQUESTED -> ACCEPTED -> ONGOING -> COMPLETED`

Alternative flow:

`REQUESTED` or `ACCEPTED -> CANCELLED`

## Features added in Version 2

- ride status enum
- service-layer validation before status change
- controlled ride transitions
- error handling for invalid actions

## Example APIs used in this stage

- `POST /rides/request`
- `PATCH /rides/{id}/accept`
- `PATCH /rides/{id}/start`
- `PATCH /rides/{id}/complete`
- `PATCH /rides/{id}/cancel`

## Business rules introduced

1. Every new ride starts as `REQUESTED`.
2. Only a `REQUESTED` ride can become `ACCEPTED`.
3. Only an `ACCEPTED` ride can become `ONGOING`.
4. Only an `ONGOING` ride can become `COMPLETED`.
5. A completed ride should not be changed again.
6. A cancelled ride should not be started or completed.

## Why this version is important

This version is where the backend starts behaving like a real system instead of just a database wrapper.

If we skip these checks, invalid actions become possible, for example:

- starting a ride that was never accepted
- completing a ride that never started
- cancelling a ride after it is already complete

The state machine prevents those mistakes.

## What students learn in Version 2

- enum usage
- state-machine thinking
- service-layer business validation
- backend flow control
- custom exceptions for invalid transitions

## Easy explanation

Imagine a real taxi ride.

The ride must happen in order:

1. customer books
2. driver accepts
3. trip starts
4. trip ends
5. payment happens later

Version 2 teaches the backend to follow that order and reject anything that breaks it.

## Good viva or presentation line

In Version 2, we added ride status logic so the backend could control the exact order of ride actions. This made the system more realistic because every ride now follows a proper state-machine flow.
