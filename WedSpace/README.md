# WedSpace - Wedding Venue Booking & Management Platform

WedSpace is a comprehensive full-stack application designed to streamline the process of finding, comparing, and booking wedding venues. It provides a seamless experience for both potential wedding planners (users) and venue owners.

## 🚀 Overview

- **Frontend**: A modern, interactive React application.
- **Backend**: A robust Spring Boot REST API.
- **Database**: SQL-based storage for users, venues, bookings, and payments.

## ✨ Key Features

### For Users
- **Discover**: Search for halls by city, type (Hotel, Garden, Beach), and capacity.
- **Compare**: Side-by-side comparison of venues to help make the best choice.
- **AI Concierge**: Get personalized assistance for choosing a venue.
- **Price Builder**: Calculate the total cost based on the number of guests and venue-specific rates.
- **Booking**: Real-time booking with hold status and expiry.
- **Payments**: Secure payment integration for confirming bookings.
- **Reviews & Ratings**: Share experiences and view feedback from other users.

### For Owners
- **Venue Management**: Add and update venue details, images, and pricing.
- **Dashboard**: Track venue performance with detailed statistics (Total Bookings, Revenue, Inquiries).
- **Inquiry System**: Communicate directly with potential customers.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, CSS, React Router, i18next.
- **Backend**: Java, Spring Boot, Spring Security, Hibernate/JPA.
- **Database**: MySQL (defined in `schema.sql`).
- **Build Tools**: Maven (Backend), npm (Frontend).

## 📂 Project Structure

```text
WedSpace/
├── frontend/           # React + Vite application
├── backend/            # Spring Boot application
├── schema.sql          # Database schema definitions
└── README.md           # Project documentation
```

## 🚥 Getting Started

### Backend Setup
1. Ensure you have **Java 17+** and **Maven** installed.
2. Set up your MySQL database using the `schema.sql` file provided in the root.
3. Configure your database credentials in `backend/src/main/resources/application.properties` (or equivalent).
4. Run the backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

### Frontend Setup
1. Ensure you have **Node.js** installed.
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## 📜 Database Schema
The database consists of the following main tables:
- `users`: Stores user and owner profiles.
- `halls`: Details about wedding venues.
- `bookings`: Manages venue reservations.
- `payments`: Tracks transaction history.
- `reviews`: Stores user feedback.
- `messages`: Inquiry system for direct communication.

---
Created with ❤️ for WedSpace.
