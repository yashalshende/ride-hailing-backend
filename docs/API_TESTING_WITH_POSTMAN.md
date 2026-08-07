# API Testing With Postman

## 1. Start the application

1. Make sure MySQL is running.
2. Check `src/main/resources/application.properties`.
3. Start the app:

```powershell
.\mvnw.cmd spring-boot:run
```

Base URL:

```text
http://localhost:8080
```

Database used by default:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ride_hailing_app_db?createDatabaseIfNotExist=true
```

## 2. Authorization header

For every protected request, add:

```text
Authorization: Bearer <your-jwt-token>
```

## 3. Register a rider

- Method: `POST`
- URL: `http://localhost:8080/auth/register/rider`

```json
{
  "name": "Aarav Rider",
  "email": "aarav.rider@example.com",
  "phone": "9876543210",
  "password": "secret123"
}
```

Save the returned `accessToken` as `riderToken`.

## 4. Register a driver

- Method: `POST`
- URL: `http://localhost:8080/auth/register/driver`

```json
{
  "name": "Diya Driver",
  "email": "diya.driver@example.com",
  "phone": "9876500000",
  "password": "secret123",
  "vehicleNo": "MH31AB1234",
  "licenseNo": "LIC-778899",
  "vehicleType": "MINI",
  "currentLatitude": 21.1458,
  "currentLongitude": 79.0882,
  "serviceRadiusKm": 8
}
```

Save the returned `accessToken` as `driverToken`.

## 5. Login later if needed

### Rider login

- Method: `POST`
- URL: `http://localhost:8080/auth/login`

```json
{
  "email": "aarav.rider@example.com",
  "password": "secret123"
}
```

### Driver login

- Method: `POST`
- URL: `http://localhost:8080/auth/login`

```json
{
  "email": "diya.driver@example.com",
  "password": "secret123"
}
```

## 6. Rider creates a ride request

- Method: `POST`
- URL: `http://localhost:8080/rides`
- Header: `Authorization: Bearer <riderToken>`

```json
{
  "pickupAddress": "Ramdeobaba University",
  "dropAddress": "Sitabuldi",
  "pickupLatitude": 21.1467,
  "pickupLongitude": 79.0601,
  "dropLatitude": 21.1463,
  "dropLongitude": 79.0889,
  "vehicleType": "MINI",
  "estimatedDistanceKm": 9.5,
  "estimatedDurationMinutes": 22
}
```

Expected result:

- ride is created with status `REQUESTED`
- no driver is assigned yet

Save the returned `id` as `rideId`.

## 7. Driver checks nearby requests

- Method: `GET`
- URL: `http://localhost:8080/drivers/me/nearby-requests`
- Header: `Authorization: Bearer <driverToken>`

Expected result:

- only `REQUESTED` rides inside the driver's radius are returned

## 8. Driver accepts the ride

- Method: `PATCH`
- URL: `http://localhost:8080/rides/{rideId}/accept`
- Header: `Authorization: Bearer <driverToken>`

Expected result:

- ride becomes `ACCEPTED`
- driver becomes unavailable

## 9. Driver starts the ride

- Method: `PATCH`
- URL: `http://localhost:8080/rides/{rideId}/start`
- Header: `Authorization: Bearer <driverToken>`

Expected result:

- ride becomes `ONGOING`

## 10. Driver completes the ride

- Method: `PATCH`
- URL: `http://localhost:8080/rides/{rideId}/complete`
- Header: `Authorization: Bearer <driverToken>`

```json
{
  "actualDistanceKm": 10.2,
  "actualDurationMinutes": 25,
  "paymentMethod": "UPI"
}
```

Expected result:

- ride becomes `COMPLETED`
- fare is calculated
- payment record is created
- driver becomes available again

## 11. Rider or driver fetches payment

- Method: `GET`
- URL: `http://localhost:8080/payments/ride/{rideId}`
- Header: `Authorization: Bearer <riderToken>` or `Authorization: Bearer <driverToken>`

## 12. Useful profile and history endpoints

### Rider

- `GET /auth/me`
- `GET /riders/me`
- `GET /riders/me/rides`
- `GET /payments/my`

### Driver

- `GET /auth/me`
- `GET /drivers/me`
- `GET /drivers/me/rides`
- `GET /payments/my`
- `PATCH /drivers/me/location`
- `PATCH /drivers/me/availability`

Driver location update example:

```json
{
  "latitude": 21.1501,
  "longitude": 79.0855
}
```

Driver availability update example:

```json
{
  "available": true
}
```

## 13. Rider cancels before ride starts

- Method: `PATCH`
- URL: `http://localhost:8080/rides/{rideId}/cancel`
- Header: `Authorization: Bearer <riderToken>`

Works only when the ride is still `REQUESTED` or `ACCEPTED`.

## 14. Common errors

- `Rider already has an active ride`
  - complete or cancel the existing active ride first

- `Ride is outside the driver's service radius`
  - move the driver closer or increase `serviceRadiusKm`

- `Driver must be available before accepting a ride`
  - set availability correctly or finish the current ride

- `Ride must be ACCEPTED before starting`
  - accept the ride first

- `Ride must be ONGOING before completion`
  - start the ride first

- `Only the assigned driver can update this ride`
  - make sure the same driver account is used for start/complete

- `Completed rides cannot be cancelled`
  - cancellation is only allowed before ride completion
