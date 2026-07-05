# Version 6 - Nearby Driver Matching and Radius Filtering

## What Version 6 means

Version 6 improves the ride assignment idea and makes it closer to a real ride-hailing application.

Instead of assigning the first available driver automatically, the backend now checks driver location and service radius so a driver sees only nearby ride requests.

## Main objective

Restrict ride visibility and ride acceptance based on location proximity.

## New driver fields introduced

- current latitude
- current longitude
- service radius in kilometers
- availability

## New ride fields used for matching

- pickup latitude
- pickup longitude

## Matching logic added

1. Rider creates a ride with pickup coordinates.
2. Ride stays in `REQUESTED` status.
3. Driver updates location and availability.
4. Driver fetches nearby requests.
5. Repository filters only rides inside the driver's radius.
6. Driver accepts one of those visible rides.

## Why this is better than old simple assignment

The old beginner approach was:

- find first available driver
- assign immediately

The upgraded approach is better because:

- location matters
- drivers should not receive far-away requests
- rider request should exist before driver action
- acceptance should be a driver decision

## Technical idea used

The repository performs a coordinate-based distance check inside the query.

This means:

- filtering happens at database level
- only relevant ride requests are returned
- the service layer gets cleaner results

The project uses a simple approximation instead of a full maps engine, which is good for learning and still demonstrates the business concept properly.

## Example API in this stage

- `GET /drivers/me/nearby-requests`

## Important validations

- only `REQUESTED` rides are shown
- driver must be available
- driver must be inside service radius
- driver must not already have another active ride

## What students learn in Version 6

- business filtering using coordinates
- better driver-assignment design
- query-side validation
- more realistic ride discovery logic

## Easy explanation

Version 6 answers this real-world question:

"How does a driver see only the rides that are near them?"

The backend compares:

- driver's current location
- ride pickup location
- driver's allowed service radius

If the ride is close enough, it becomes visible to that driver.

## Good viva or presentation line

In Version 6, we replaced beginner-style first-driver assignment with radius-based ride discovery. Drivers now see only requested rides that are close to their current location, which makes the project behave more like a real ride-hailing backend.
