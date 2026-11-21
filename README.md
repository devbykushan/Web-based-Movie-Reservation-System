# CineVista - Online Movie Ticket Booking System

A full-stack cinema ticket booking and theater management platform built with **Spring Boot 3**, **Thymeleaf**, and **MySQL**.

---

## 📁 Project Architecture & Structure

The project has been organized with clear separation between **Frontend**, **Backend**, and **Database**:

```text
CineVista/
├── 📂 backend/              -> src/main/java/com/moviesystem/ (Direct link to Java backend)
│   ├── config/              # Security and Web configurations
│   ├── controller/          # REST APIs & Web Controllers (Auth, Movie, Admin, Theater)
│   ├── dto/                 # Data Transfer Objects
│   ├── model/               # JPA Entities (Movie, User, Theater, Seat, Booking, Payment)
│   ├── repository/          # Spring Data JPA Repositories
│   └── service/             # Business Logic & Services
│
├── 📂 frontend/             -> src/main/resources/templates/ (Direct link to UI templates)
│   ├── client/              # Client-side user interface
│   │   ├── index.html       # Landing page with login & registration modals
│   │   ├── movies.html      # Movie browsing & selection
│   │   ├── select-seats.html# Interactive seat layout & booking
│   │   ├── payment.html     # Checkout & payment processing
│   │   ├── profile.html     # User profile management
│   │   └── bookings.html    # Booking history & e-tickets
│   └── admin/               # Admin management dashboards
│       ├── theater-manager/ # Theater, Seat & Movie Management
│       ├── user-manager/    # User administration & statistics
│       └── marketing_manager/# Discount coupons & marketing
│
├── 📂 database/             -> src/main/resources/sql/ (Direct link to SQL migrations)
│   ├── movie_system_schema.sql
│   ├── add_booking_date_column.sql
│   └── add_discount_coupons_table.sql
│
├── 📂 docs/                 # Documentation & SQL Server configurations
├── 📄 pom.xml               # Maven dependencies and build configuration
└── 📂 src/                  # Standard Maven source directory
```

---

## 🚀 Running the Project

### Prerequisites
* Java 17 or higher (Java 21/25 supported)
* MySQL Server (running on `localhost:3306`)
* Maven 3.x

### Run Command
```bash
mvn spring-boot:run
```

Access the application at: **[http://localhost:8080](http://localhost:8080)**

---

## 🔐 Credentials & Roles

### 1. Client / Customer
* Register a new account or log in with:
  * **Username:** `testuser`
  * **Password:** `password123`

### 2. Admin / Managers
Log in using the homepage Sign In form with manager credentials:
* **Theater & Movie Manager:** `laym` / `laym123` -> `/admin/theater-manager`
* **User Manager:** `usem` / `usem123` -> `/admin/user-manager/dashboard`
* **Marketing Manager:** `finm` / `finm123` -> `/admin/marketing-manager`
