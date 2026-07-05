# Version 5 - Role-Based APIs and Ownership Rules

## What Version 5 means

Version 5 builds on JWT authentication and adds authorization logic.

Authentication answers:

"Who is the user?"

Authorization answers:

"What is this user allowed to do?"

This version separates rider behavior from driver behavior.

## Main objective

Use roles and ownership checks so every user can access only the APIs and records meant for them.

## Roles used in the project

- `ROLE_RIDER`
- `ROLE_DRIVER`
- `ROLE_ADMIN`

## Access rules introduced

### Rider rules

- rider can view own profile
- rider can request a ride
- rider can see own rides
- rider can cancel own eligible ride
- rider can view own payments

### Driver rules

- driver can view own profile
- driver can update own location
- driver can update own availability
- driver can see nearby requested rides
- driver can start or complete only assigned rides
- driver can view own payment history

### Admin rules

- admin can access system-wide rider, driver, ride, and payment lists

## Important ownership checks

This version also makes sure that:

- one rider cannot open another rider's ride
- one driver cannot complete another driver's ride
- payment visibility follows ride ownership

## Example APIs highlighted in this stage

- `GET /auth/me`
- `GET /riders/me`
- `GET /riders/me/rides`
- `GET /drivers/me`
- `GET /drivers/me/rides`
- `GET /payments/my`

## Why this version is important

JWT alone is not enough.

Even if a user is logged in, the backend must still control which actions are allowed for that user.

Without role-based rules:

- riders could use driver endpoints
- drivers could edit rides not assigned to them
- users could access unrelated payment records

This version fixes that.

## What students learn in Version 5

- role-based access design
- `@PreAuthorize`
- ownership validation
- secure API response design
- DTO-based responses instead of exposing entities directly

## Easy explanation

Version 5 is like giving separate responsibilities in the system:

- riders book
- drivers operate rides
- admins monitor the whole system

Everyone is logged in, but not everyone can do everything.

## Good viva or presentation line

In Version 5, we separated rider, driver, and admin responsibilities using role-based authorization. This made the backend safer and more realistic because each user type can now access only the APIs and data meant for them.
