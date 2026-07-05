# Version 1 - Basic CRUD Foundation

## What Version 1 means

Version 1 is the starting point of the project. In this stage, the goal is not to build a complete ride-hailing platform yet. The goal is to create the base backend structure so the project can store and return data correctly.

This version focuses on simple CRUD-style backend development:

- create data
- read data
- connect to the database
- organize code into layers

## Main objective

Build the first working Spring Boot backend with the core modules needed for a ride-hailing system:

- Rider
- Driver
- Ride

At this stage, these modules are mainly about storing and fetching records.

## Features added in Version 1

- create rider data
- view rider data
- create driver data
- view driver data
- create ride records
- view ride records
- connect application to MySQL
- use Spring Data JPA repositories

## Project structure introduced

This version teaches the standard Spring Boot layered architecture:

- `entity`
  - used to define database tables as Java classes
- `repository`
  - used to talk to the database
- `service`
  - used to keep business logic outside the controller
- `controller`
  - used to expose REST APIs

## Typical APIs in this version

Examples of the beginner CRUD endpoints in the early project stage:

- `POST /riders`
- `GET /riders`
- `POST /drivers`
- `GET /drivers`
- `POST /rides`
- `GET /rides`

These APIs are simple and mainly prove that the backend can accept requests and return stored data.

## What students learn in Version 1

- how a Spring Boot project is organized
- how `@Entity` maps Java classes to tables
- how repositories help with save and fetch operations
- how controllers receive HTTP requests
- how services keep code clean
- how MySQL is connected to the application

## Why this version matters

Without Version 1, later features would have no base to stand on.

Before adding status flow, JWT, driver matching, or payments, we first need:

- tables
- entities
- repositories
- controllers
- working API responses

So Version 1 is the foundation version.

## Easy explanation

Think of Version 1 as building the skeleton of the application.

We are not yet deciding:

- who can accept rides
- how ride status changes
- how payment is created
- which driver is nearby

We are only making sure the system can hold ride-hailing data properly.

## Good viva or presentation line

In Version 1, we created the core backend structure of the project using Spring Boot, JPA, MySQL, entities, repositories, services, and controllers. This version gave us the basic CRUD foundation needed for all later ride-hailing features.
