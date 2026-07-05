# Version Roadmap

This folder now documents the full 7-version growth of the project from beginner CRUD backend to a more complete ride-hailing application.

## Version files

- `V1_BASIC_CRUD_EXPLANATION.md`
- `V2_RIDE_STATUS_LOGIC_EXPLANATION.md`
- `V3_PAYMENT_MODULE_EXPLANATION.md`
- `V4_JWT_AUTHENTICATION_EXPLANATION.md`
- `V5_ROLE_BASED_API_EXPLANATION.md`
- `V6_NEARBY_DRIVER_MATCHING_EXPLANATION.md`
- `V7_FULL_APPLICATION_FLOW_EXPLANATION.md`

## Short summary of each version

### Version 1 - Basic CRUD Foundation

- created the project structure
- added entities, repositories, services, and controllers
- connected the project to MySQL

### Version 2 - Ride Status and State Machine Logic

- introduced ride statuses
- validated ride transition order
- added business-rule checks for ride flow

### Version 3 - Payment Module and Fare Generation

- created payment entity
- calculated fare at ride completion
- linked payment generation to completed rides

### Version 4 - JWT Authentication and Security

- added user registration and login
- introduced password hashing and JWT tokens
- protected APIs using Spring Security

### Version 5 - Role-Based APIs and Ownership Rules

- separated rider, driver, and admin responsibilities
- added secure self-profile, self-ride, and self-payment access
- prevented users from accessing unrelated records

### Version 6 - Nearby Driver Matching and Radius Filtering

- used pickup coordinates and driver location
- filtered nearby ride requests using driver radius
- improved ride discovery beyond simple assignment

### Version 7 - Full Ride-Hailing Application Flow

- combined all previous features
- delivered end-to-end ride flow from login to payment
- made the backend feel like a complete app

## Recommended reading order

1. `V1_BASIC_CRUD_EXPLANATION.md`
2. `V2_RIDE_STATUS_LOGIC_EXPLANATION.md`
3. `V3_PAYMENT_MODULE_EXPLANATION.md`
4. `V4_JWT_AUTHENTICATION_EXPLANATION.md`
5. `V5_ROLE_BASED_API_EXPLANATION.md`
6. `V6_NEARBY_DRIVER_MATCHING_EXPLANATION.md`
7. `V7_FULL_APPLICATION_FLOW_EXPLANATION.md`
