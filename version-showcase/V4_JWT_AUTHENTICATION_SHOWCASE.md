# Version 4: JWT Authentication

## Main functionality

- Login and registration with JWT token generation
- Token-based authentication for protected APIs

## What to show

- `src/main/java/com/ridehailing/controller/AuthController.java`
- `src/main/java/com/ridehailing/service/AuthService.java`
- `src/main/java/com/ridehailing/security/JwtService.java`
- `src/main/java/com/ridehailing/security/JwtAuthenticationFilter.java`

## Demo focus

- Register a rider or driver
- Show the `accessToken` returned by the backend
- Use that token to access `/auth/me`
