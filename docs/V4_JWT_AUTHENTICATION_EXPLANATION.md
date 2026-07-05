# Version 4 - JWT Authentication and Security

## What Version 4 means

Version 4 moves the project from an open academic backend into a secured application backend.

Before this version, anyone could theoretically call the APIs if the route was known. That is not acceptable in a real app. So Version 4 introduces authentication using JWT.

## Main objective

Allow users to register, log in, receive a token, and access protected APIs securely.

## Security concepts introduced

- registration
- login
- password hashing
- JWT token generation
- JWT token validation
- stateless authentication
- Spring Security filter chain

## New backend design introduced

This version adds a shared account model:

- `UserAccount`

This entity stores:

- name
- email
- phone
- encrypted password
- role

Then rider and driver profiles are connected to that account.

## Public APIs introduced

- `POST /auth/register/rider`
- `POST /auth/register/driver`
- `POST /auth/login`

## Protected API idea

After login, the backend returns a JWT token.

Then the client sends:

`Authorization: Bearer <token>`

on protected requests.

## How JWT flow works

1. User registers or logs in.
2. Server verifies credentials.
3. Server creates a JWT token.
4. Client stores that token.
5. Client sends the token on future requests.
6. Security filter validates the token before the request reaches the controller.

## Why this version is important

Ride-hailing data is private and sensitive.

Examples:

- a rider should not see another rider's ride
- a driver should not update someone else's trip
- payment data should not be public

JWT security is what makes controlled access possible.

## What students learn in Version 4

- Spring Security basics
- `UserDetails` and authentication flow
- password encryption with BCrypt
- stateless token-based security
- how filters protect APIs

## Easy explanation

Version 4 answers this question:

"How does the backend know who is making the request?"

The answer is:

- the user logs in
- the server gives a token
- the token is checked on every protected request

That token tells the backend which user is calling the API.

## Good viva or presentation line

In Version 4, we added JWT-based authentication so users must register and log in before using protected APIs. This made the backend secure and ready for role-based access control.
