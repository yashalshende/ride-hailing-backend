# Complete Run and Postman Testing Guide

## Purpose of this guide

This document is the detailed step-by-step guide for:

- setting up the project correctly
- running the backend successfully
- testing the full ride-hailing flow in Postman

If you want one single file to follow from start to finish, use this guide.

## 1. What you need before running

Make sure the following software is installed:

- Java 21
- MySQL 8 or compatible MySQL server
- Maven wrapper support through the project files
- Postman
- IntelliJ IDEA or any Java IDE if you want to run from an IDE

## 2. Project location

Project folder:

`D:\CRT-Project (Ride-Hailing)\ride-hailing-backend`

## 3. Default application configuration

The project currently uses these values in [application.properties](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/src/main/resources/application.properties):

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ride_hailing_app_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=Hatma123@#$
server.port=8080
app.jwt.secret=please-change-this-secret-key-before-production-ride-hailing-app-2026
app.jwt.expiration-ms=86400000
```

## 4. Important note before first run

This upgraded version uses a newer schema than the older CRUD project.

If you previously ran an older version of this ride-hailing project:

- use the new database name already configured, or
- drop the old tables manually, or
- create a fresh database before running

Recommended database name:

`ride_hailing_app_db`

## 5. Check Java version

Open PowerShell in the project folder and run:

```powershell
java -version
```

You should see Java 21.

If Java is missing or the version is much older, the project may fail to run.

## 6. Check MySQL

Make sure your MySQL server is running on:

- host: `localhost`
- port: `3306`

If your MySQL username or password is different, update [application.properties](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/src/main/resources/application.properties).

Example:

```properties
spring.datasource.username=root
spring.datasource.password=your_password_here
```

If your MySQL setup uses newer authentication defaults and you see `Public Key Retrieval is not allowed`, make sure the JDBC URL includes:

```properties
allowPublicKeyRetrieval=true
```

## 7. Optional database creation

The JDBC URL contains:

`createDatabaseIfNotExist=true`

So the app can create the database automatically if MySQL permissions allow it.

If you prefer to create it manually, run this in MySQL:

```sql
CREATE DATABASE ride_hailing_app_db;
```

## 8. How to run the project from PowerShell

Open PowerShell inside:

`D:\CRT-Project (Ride-Hailing)\ride-hailing-backend`

Run:

```powershell
.\mvnw.cmd spring-boot:run
```

## 9. Alternative build and run flow

If you want to build first:

```powershell
.\mvnw.cmd clean package
```

Then run the jar:

```powershell
java -jar .\target\ride-hailing-backend-0.0.1-SNAPSHOT.jar
```

## 10. How to know the app started correctly

The app should start on:

`http://localhost:8080`

Typical successful startup signs:

- Spring Boot logs finish without error
- Tomcat starts on port `8080`
- Hibernate creates or updates tables
- no database-authentication error appears

## 11. Common startup problems

### Port 8080 already in use

Fix options:

- stop the process using port `8080`, or
- change `server.port` in `application.properties`

Example:

```properties
server.port=8081
```

If you change the port, also update Postman URLs.

### MySQL access denied

Cause:

- wrong username
- wrong password
- MySQL server not running

Fix:

- correct the DB credentials in `application.properties`
- start MySQL

### Java version mismatch

Cause:

- Java version is below 21

Fix:

- install Java 21
- update `JAVA_HOME`

## 12. Importing the Postman collection

The project already contains a Postman collection:

[Ride-Hailing-Backend.postman_collection.json](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/postman/Ride-Hailing-Backend.postman_collection.json)

In Postman:

1. Click `Import`
2. Choose the collection file
3. Import it into your workspace

## 13. Recommended Postman variables

Create a Postman environment with these variables:

- `baseUrl`
- `riderToken`
- `driverToken`
- `rideId`

Recommended values:

- `baseUrl = http://localhost:8080`
- `riderToken =` leave empty at first
- `driverToken =` leave empty at first
- `rideId =` leave empty at first

## 14. Headers you will use often

### JSON requests

```text
Content-Type: application/json
```

### Protected requests

```text
Authorization: Bearer <token>
```

## 15. Full testing order in Postman

Follow this exact order for the smoothest test flow.

## 16. Step 1 - Register rider

- Method: `POST`
- URL: `{{baseUrl}}/auth/register/rider`

Body:

```json
{
  "name": "Aarav Rider",
  "email": "aarav.rider@example.com",
  "phone": "9876543210",
  "password": "secret123"
}
```

Expected result:

- `200 OK`
- JSON response with:
  - `accessToken`
  - `userId`
  - `profileId`
  - `role`

Save `accessToken` into Postman variable `riderToken`.

## 17. Step 2 - Register driver

- Method: `POST`
- URL: `{{baseUrl}}/auth/register/driver`

Body:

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

Expected result:

- `200 OK`
- JSON response with token and driver profile info

Save `accessToken` into Postman variable `driverToken`.

## 18. Step 3 - Check current rider login

- Method: `GET`
- URL: `{{baseUrl}}/auth/me`
- Header:

```text
Authorization: Bearer {{riderToken}}
```

Expected result:

- rider account details are returned

## 19. Step 4 - Check current driver login

- Method: `GET`
- URL: `{{baseUrl}}/auth/me`
- Header:

```text
Authorization: Bearer {{driverToken}}
```

Expected result:

- driver account details are returned

## 20. Step 5 - Rider creates a ride

- Method: `POST`
- URL: `{{baseUrl}}/rides`
- Headers:

```text
Content-Type: application/json
Authorization: Bearer {{riderToken}}
```

Body:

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

- `200 OK`
- ride status is `REQUESTED`
- `driverId` is `null`

Save the returned `id` as `rideId`.

## 21. Step 6 - Driver checks nearby requested rides

- Method: `GET`
- URL: `{{baseUrl}}/drivers/me/nearby-requests`
- Header:

```text
Authorization: Bearer {{driverToken}}
```

Expected result:

- the requested ride appears if the pickup is inside the driver radius

If the ride does not appear:

- update the driver location
- increase `serviceRadiusKm`
- create a new driver closer to the pickup point

## 22. Step 7 - Driver accepts the ride

- Method: `PATCH`
- URL: `{{baseUrl}}/rides/{{rideId}}/accept`
- Header:

```text
Authorization: Bearer {{driverToken}}
```

Expected result:

- ride status becomes `ACCEPTED`
- driver becomes unavailable

## 23. Step 8 - Driver starts the ride

- Method: `PATCH`
- URL: `{{baseUrl}}/rides/{{rideId}}/start`
- Header:

```text
Authorization: Bearer {{driverToken}}
```

Expected result:

- ride status becomes `ONGOING`

## 24. Step 9 - Driver completes the ride

- Method: `PATCH`
- URL: `{{baseUrl}}/rides/{{rideId}}/complete`
- Headers:

```text
Content-Type: application/json
Authorization: Bearer {{driverToken}}
```

Body:

```json
{
  "actualDistanceKm": 10.2,
  "actualDurationMinutes": 25,
  "paymentMethod": "UPI"
}
```

Expected result:

- ride status becomes `COMPLETED`
- `finalFare` is filled
- payment is created
- driver becomes available again

## 25. Step 10 - Fetch payment by ride id

- Method: `GET`
- URL: `{{baseUrl}}/payments/ride/{{rideId}}`

You can call it using rider token or driver token.

Header example:

```text
Authorization: Bearer {{riderToken}}
```

Expected result:

- payment details linked to the ride

## 26. Step 11 - Check rider ride history

- Method: `GET`
- URL: `{{baseUrl}}/riders/me/rides`
- Header:

```text
Authorization: Bearer {{riderToken}}
```

Expected result:

- list of the rider's rides

## 27. Step 12 - Check driver ride history

- Method: `GET`
- URL: `{{baseUrl}}/drivers/me/rides`
- Header:

```text
Authorization: Bearer {{driverToken}}
```

Expected result:

- list of rides handled by that driver

## 28. Step 13 - Check payment history

### Rider payment history

- Method: `GET`
- URL: `{{baseUrl}}/payments/my`
- Header:

```text
Authorization: Bearer {{riderToken}}
```

### Driver payment history

- Method: `GET`
- URL: `{{baseUrl}}/payments/my`
- Header:

```text
Authorization: Bearer {{driverToken}}
```

## 29. Optional test - Rider cancels a ride

Create a fresh ride and cancel it before it becomes `ONGOING`.

- Method: `PATCH`
- URL: `{{baseUrl}}/rides/{{rideId}}/cancel`
- Header:

```text
Authorization: Bearer {{riderToken}}
```

Expected result:

- ride status becomes `CANCELLED`

## 30. Optional test - Update driver location

- Method: `PATCH`
- URL: `{{baseUrl}}/drivers/me/location`
- Headers:

```text
Content-Type: application/json
Authorization: Bearer {{driverToken}}
```

Body:

```json
{
  "latitude": 21.1501,
  "longitude": 79.0855
}
```

## 31. Optional test - Update driver availability

- Method: `PATCH`
- URL: `{{baseUrl}}/drivers/me/availability`
- Headers:

```text
Content-Type: application/json
Authorization: Bearer {{driverToken}}
```

Body:

```json
{
  "available": true
}
```

## 32. Common Postman mistakes

### Missing token

Problem:

- request returns `401`

Cause:

- `Authorization` header missing

Fix:

- add `Bearer <token>`

### Wrong token type

Problem:

- rider tries to call driver endpoint

Cause:

- role mismatch

Fix:

- use `riderToken` for rider APIs
- use `driverToken` for driver APIs

### Ride not visible to driver

Problem:

- nearby request list is empty

Cause:

- driver too far from ride pickup
- service radius too small
- driver availability is false

Fix:

- update driver location
- increase radius
- make sure driver is available

### Rider cannot create another ride

Problem:

- backend returns `Rider already has an active ride`

Fix:

- complete or cancel the earlier active ride first

### Driver cannot accept ride

Problem:

- backend returns availability or radius error

Fix:

- ensure the driver is available
- ensure the ride is within driver radius
- ensure the driver is not already handling another active ride

## 33. Recommended quick validation checklist

After a full successful run, verify that:

- rider registration works
- driver registration works
- login token works
- rider can create ride
- driver can see nearby ride
- driver can accept ride
- driver can start ride
- driver can complete ride
- payment is generated
- histories return correct data

## 34. Files related to running and testing

- [README.md](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/README.md)
- [API_TESTING_WITH_POSTMAN.md](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/docs/API_TESTING_WITH_POSTMAN.md)
- [Ride-Hailing-Backend.postman_collection.json](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/postman/Ride-Hailing-Backend.postman_collection.json)
- [application.properties](/D:/CRT-Project%20(Ride-Hailing)/ride-hailing-backend/src/main/resources/application.properties)

## 35. Best short summary

To run this project properly:

1. make sure Java 21 and MySQL are ready
2. check database credentials
3. start the app with `.\mvnw.cmd spring-boot:run`
4. import the Postman collection
5. register rider and driver
6. create a ride as rider
7. accept, start, and complete it as driver
8. verify payment and ride history
