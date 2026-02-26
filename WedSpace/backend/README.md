# WedSpace Backend

The backend for WedSpace is a Spring Boot application that provides a RESTful API for managing users, wedding halls, bookings, and payments.

## Tech Stack

- **Java 17**
- **Spring Boot**
- **Spring Data JPA** (Hibernate)
- **Spring Security** (Authentication/Authorization)
- **Maven** - Dependency Management
- **MySQL** - Database

## Key API Endpoints

- `/api/auth`: Registration and Login for Users and Owners.
- `/api/halls`: CRUD operations for wedding venues.
- `/api/stats`: Dashboard metrics for owners.

## Database Setup

The database schema is defined in the root `schema.sql` file. Import this file into your SQL environment before running the application.

## Run Locally

1. Configure database connection in `src/main/resources/application.properties`.
2. Build the project:
   ```bash
   mvn clean install
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

## Package Structure

- `com.wedspace.controller`: REST Controllers.
- `com.wedspace.model`: JPA Entities (User, Hall, Booking).
- `com.wedspace.repository`: Spring Data Repositories.
- `com.wedspace.service`: Business Logic.
- `com.wedspace.config`: Security and other configurations.
