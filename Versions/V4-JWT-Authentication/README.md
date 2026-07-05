# Version 4 - JWT Authentication and Security

Builds on [Version 3](../V3-Payment-Module) by moving the backend from a fully open API to one that
requires registration, login, and a valid JWT on every protected request. See
[`docs/V4_JWT_AUTHENTICATION_EXPLANATION.md`](../../docs/V4_JWT_AUTHENTICATION_EXPLANATION.md) for the full write-up.

## What's new in this version

- `UserAccount` entity (implements `UserDetails`): name, email, hashed password, phone, role
- `Rider` and `Driver` no longer store their own name/email/phone — they now link to a `UserAccount`
  via a one-to-one relationship, so a person registers once and gets a role-specific profile
- `AppRole` (`ROLE_RIDER`, `ROLE_DRIVER`)
- BCrypt password hashing, `JwtService` (token issue/validate), `JwtAuthenticationFilter`
  (validates the `Authorization: Bearer <token>` header on every request), stateless `SecurityConfig`
- Only `/auth/register/**` and `/auth/login` are public — every other endpoint now requires a valid JWT

**Important scope note:** this version is about *authentication* only ("who is the user?"), not
*authorization* ("what can they do?"). There are no role checks or ownership checks yet — any
logged-in user (rider or driver) can call any protected endpoint. Role-based restriction and
ownership rules are added in [Version 5](../V5-Role-Based-API).

## Endpoints

| Method | Path                       | Auth required | Description                          |
|--------|----------------------------|----------------|----------------------------------------|
| POST   | `/auth/register/rider`     | no             | register a new rider account + profile |
| POST   | `/auth/register/driver`    | no             | register a new driver account + profile|
| POST   | `/auth/login`              | no             | returns a JWT access token              |
| GET    | `/auth/me`                 | yes            | current logged-in user's profile        |
| GET    | `/riders`, `/riders/{id}`  | yes            | read riders                             |
| GET    | `/drivers`, `/drivers/{id}`| yes            | read drivers                            |
| POST/GET/PATCH `/rides/**` | yes | same ride lifecycle as Version 3         |
| GET    | `/payments/**`             | yes            | same payment endpoints as Version 3     |

## How to run

1. MySQL running locally with the credentials in `src/main/resources/application.properties`
   (auto-creates `ride_hailing_v4_db`).
2. From this folder: `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux).
3. The app starts on **port 8084**.

## Try it

```bash
# Register a rider and driver
curl -X POST http://localhost:8084/auth/register/rider -H "Content-Type: application/json" \
  -d "{\"name\":\"Asha\",\"email\":\"asha@example.com\",\"phone\":\"9876543210\",\"password\":\"secret123\"}"

curl -X POST http://localhost:8084/auth/register/driver -H "Content-Type: application/json" \
  -d "{\"name\":\"Ravi\",\"email\":\"ravi@example.com\",\"phone\":\"9876500000\",\"password\":\"secret123\",\"vehicleNo\":\"MH12AB1234\",\"licenseNo\":\"LIC001\"}"

# Log in and grab the token
TOKEN=$(curl -s -X POST http://localhost:8084/auth/login -H "Content-Type: application/json" \
  -d "{\"email\":\"asha@example.com\",\"password\":\"secret123\"}" | python -c "import sys,json;print(json.load(sys.stdin)['accessToken'])")

# Calling a protected endpoint without a token now correctly fails with 401
curl -i http://localhost:8084/riders

# ...but works with the token
curl http://localhost:8084/riders -H "Authorization: Bearer $TOKEN"
curl http://localhost:8084/auth/me -H "Authorization: Bearer $TOKEN"
```
