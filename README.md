<div align="center">

# 🎬 CineVista - Cinema & Movie Ticket Reservation System

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg?logo=springboot)](https://spring.io/projects/spring-boot)
[![Java](https://img.shields.io/badge/Java-17%20%7C%2021%20%7C%2025-orange.svg?logo=openjdk)](https://www.oracle.com/java/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0%2B-blue.svg?logo=mysql)](https://www.mysql.com/)
[![Thymeleaf](https://img.shields.io/badge/Frontend-Thymeleaf%20%2B%20Bootstrap%205-005F0E.svg?logo=thymeleaf)](https://www.thymeleaf.org/)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Build-Passing-success.svg)]()

<p align="center">
  <b>A comprehensive, enterprise-grade web-based cinema reservation and theater management platform.</b><br>
  Built with Spring Boot 3, Thymeleaf, Spring Security, Hibernate ORM, and MySQL.
</p>

[Key Features](#-key-features) •
[Architecture](#-project-architecture) •
[Installation](#-getting-started) •
[Demo Credentials](#-user-roles--demo-credentials) •
[Database Schema](#-database-schema) •
[Author](#-author)

---

</div>

## 🌟 Overview

**CineVista** is a full-featured online cinema booking management system designed for both moviegoers and cinema administrators. It provides an intuitive client booking journey—from discovering latest releases and picking custom showtimes to selecting seats on a live theater floor grid, redeeming promotional discount vouchers, simulated payment processing, and receiving a cryptographically verifiable **QR Code e-ticket**.

On the administrative end, CineVista implements a comprehensive **Role-Based Access Control (RBAC)** architecture featuring dedicated manager dashboards for theater layouts, live movie management, marketing campaigns, and customer user registries.

---

## ✨ Key Features

### 🍿 1. Client Experience (Moviegoers)
* **Live Movie Catalog:** Browse latest releases and trending blockbusters with dynamic genre filters (Action, Sci-Fi, Thriller, Drama, Animation).
* **Interactive Showtimes & Dates:** Select preferred screening date and time slots with instant seat availability counts.
* **Smart Seat Picker:** Real-time visual theater grid distinguishing **Regular**, **VIP**, and **Couple** seats with dynamic tier pricing calculation.
* **Promo Code & Discount Engine:** Apply active promotional vouchers (Percentage-based or Flat amount) with auto-calculated discounts.
* **Simulated Checkout & Payment:** Secure payment processing supporting credit/debit cards with instant confirmation.
* **Digital QR Code Pass:** Automatically generates an embedded **ZXing QR-Code E-Ticket** containing encrypted booking references for contactless gate verification.
* **User Profile & Booking History:** Registered users can track previous reservations, download digital passes, or cancel pending bookings.

### 🛡️ 2. Multi-Role Management Portals
* **Theater Manager Portal (`/admin/theater-manager`)**:
  * **Movie Management:** Add new movies with live poster image preview, edit synopsis, update showtimes, set pricing, or toggle visibility.
  * **Theater Management:** Create and configure new screening halls with capacity definitions.
  * **Dynamic Seat Layout Generator:** Generate custom seat rows (Regular, VIP, Couple) per hall with live seat grid visualization.
* **User Manager Portal (`/admin/user-manager`)**:
  * Oversee registered customer profiles, track login status, view booking statistics, and manage account states (Active/Inactive).
* **Marketing Manager Portal (`/admin/marketing-manager`)**:
  * Issue promotional discount coupons with expiry dates, usage quotas, minimum bill values, and flat/percentage rates.

### 🔒 3. Enterprise Security & Architecture
* **Spring Security & BCrypt:** End-to-end password encryption with cryptographic salt hashing.
* **Anti-History Session Cache Control:** Custom HTTP Cache-Control filter preventing cached pages from displaying via browser back-button after session invalidation/logout.
* **Data Validation & DDL-Auto:** Hibernate automated schema management, transactional rollback safety, and Jakarta Bean Validation.

---

## 🏗️ Project Architecture

The repository is organized following clean architectural principles, separating **Backend**, **Frontend**, and **Database** assets:

```text
Web-based-Movie-Reservation-System/
├── 📂 backend/                     -> src/main/java/com/moviesystem/
│   ├── 📁 config/                  # SecurityConfig, WebConfig, CacheControlConfig
│   ├── 📁 controller/              # Auth, Movie, Admin, Theater, and Payment Controllers
│   ├── 📁 dto/                     # Data Transfer Objects (DTOs)
│   ├── 📁 model/                   # JPA Entity Models (Movie, Theater, Seat, User, Booking)
│   ├── 📁 repository/              # Spring Data JPA Repositories
│   └── 📁 service/                 # Business logic, Ticket generation, Discount validation
│
├── 📂 frontend/                    -> src/main/resources/templates/
│   ├── 📁 client/                  # Customer Pages
│   │   ├── index.html              # Home landing page with interactive Login/Register modals
│   │   ├── movies.html             # Movie catalog with search & genre filtering
│   │   ├── select-seats.html       # Visual theater seating plan selector
│   │   ├── payment.html            # Checkout, coupon input & card simulation
│   │   ├── booking-success.html    # E-Ticket with QR code generation & print action
│   │   ├── bookings.html           # Customer booking history & status tracker
│   │   └── profile.html            # User account settings
│   └── 📁 admin/                   # Administrative Management Portals
│       ├── theater-manager/        # Movie CRUD, Theater creation, Seat grid editor
│       ├── user-manager/           # User dashboard & customer management
│       └── marketing_manager/      # Coupon creation & campaign management
│
├── 📂 database/                    -> src/main/resources/sql/
│   ├── movie_system_schema.sql     # Complete database DDL schema & seed records
│   ├── add_booking_date_column.sql # Migration for show date tracking
│   └── add_discount_coupons_table.sql # Migration for promotional coupon tables
│
├── 📂 docs/                        # Additional project documentation & SSMS guides
├── 📄 pom.xml                      # Maven dependencies & build configuration
└── 📂 src/                         # Standard Java Spring Boot structure
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend Framework** | [Spring Boot 3.2.0](https://spring.io/projects/spring-boot) |
| **Language** | [Java 17 / 21 / 25](https://www.oracle.com/java/) |
| **Database & ORM** | [MySQL 8.0+](https://www.mysql.com/) • [Hibernate 6 / Spring Data JPA](https://hibernate.org/) |
| **Security** | [Spring Security 6](https://spring.io/projects/spring-security) • BCrypt Hashing |
| **Frontend Templates** | [Thymeleaf](https://www.thymeleaf.org/) • HTML5 • Modern JavaScript (ES6+) |
| **UI Framework & Styling** | [Bootstrap 5.3](https://getbootstrap.com/) • [FontAwesome 6](https://fontawesome.com/) • Google Poppins Font |
| **QR Code Engine** | [Google ZXing 3.5.2](https://github.com/zxing/zxing) |
| **Mail & Notifications** | Spring Boot Starter Mail (JavaMail API) |
| **Build Tool** | [Apache Maven](https://maven.apache.org/) |

---

## 🚀 Getting Started

### 📋 Prerequisites
Ensure you have the following installed on your machine:
* **JDK 17** or higher ([Eclipse Temurin](https://adoptium.net/) or Oracle OpenJDK recommended)
* **MySQL Server 8.0+** running on `localhost:3306`
* **Apache Maven 3.8+** (or use the included Maven wrapper)
* **Git**

---

### 📥 1. Clone the Repository
```bash
git clone https://github.com/devbykushan/Web-based-Movie-Reservation-System.git
cd Web-based-Movie-Reservation-System
```

---

### 🗄️ 2. Database Configuration
1. Open MySQL CLI or MySQL Workbench and create the database:
   ```sql
   CREATE DATABASE IF NOT EXISTS moviesystem_db;
   ```

2. Configure your MySQL credentials in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/moviesystem_db?zeroDateTimeBehavior=convertToNull&allowPublicKeyRetrieval=true&useSSL=false
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   spring.jpa.hibernate.ddl-auto=update
   ```
   *(Hibernate will automatically generate all tables upon first application launch).*

---

### 💻 3. Build & Run Application
Execute the Spring Boot Maven command:

```bash
mvn clean spring-boot:run
```

Once the terminal outputs:
```text
Tomcat started on port 8080 (http) with context path ''
Started MovieSystemApplication in 2.1 seconds
```

Open your browser and navigate to:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 🔑 User Roles & Demo Credentials

The platform features unified authentication from the homepage **Sign In** modal:

| Portal Role | Username | Password | Default Redirect URL | Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Customer (Demo User)** | `testuser` | `password123` | `/client/movies` | Browse catalog, select seats, apply coupons, simulate payments, get QR e-tickets |
| **Theater Manager** | `laym` | `laym123` | `/admin/theater-manager` | **Add/Edit/Delete movies**, configure screening halls, build seat layouts |
| **User Manager** | `usem` | `usem123` | `/admin/user-manager/dashboard` | Audit registered users, manage account active states, monitor activities |
| **Marketing Manager** | `finm` | `finm123` | `/admin/marketing-manager` | Create discount coupons (percentage/flat), manage campaign validity |

> **Note:** You can also register a brand-new customer account using the **Register** tab on the homepage.

---

## 🗃️ Database Schema

The core relational database model contains 7 primary entities:

```mermaid
erDiagram
    USERS ||--o{ MOVIE_BOOKINGS : "places"
    THEATERS ||--o{ THEATER_SEATS : "contains"
    THEATERS ||--o{ MOVIE_BOOKINGS : "hosts"
    MOVIES ||--o{ MOVIE_BOOKINGS : "features"
    MOVIE_BOOKINGS ||--o| PAYMENTS : "generates"
    DISCOUNT_COUPONS ||--o{ PAYMENTS : "applies_to"

    USERS {
        bigint id PK
        varchar username UK
        varchar email UK
        varchar password
        varchar full_name
        varchar phone_number
        enum status
    }

    MOVIES {
        bigint id PK
        varchar title
        varchar genre
        int duration
        double base_price
        varchar poster_url
        varchar rating
        varchar director
        varchar cast
        varchar show_times
        boolean is_active
    }

    THEATERS {
        bigint id PK
        varchar theater_name UK
        int total_seats
        int available_seats
        varchar theater_status
        boolean is_active
    }

    THEATER_SEATS {
        bigint id PK
        bigint theater_id FK
        varchar seat_number
        varchar seat_row
        int seat_column
        varchar seat_type
        varchar seat_status
    }

    MOVIE_BOOKINGS {
        bigint id PK
        varchar booking_reference UK
        bigint user_id FK
        bigint movie_id FK
        bigint theater_id FK
        varchar booking_date
        varchar showtime
        double total_price
        varchar status
    }

    PAYMENTS {
        bigint id PK
        bigint booking_id FK
        double amount
        varchar payment_method
        varchar payment_status
        varchar coupon_code
    }

    DISCOUNT_COUPONS {
        bigint id PK
        varchar coupon_code UK
        enum discount_type
        decimal discount_value
        decimal minimum_amount
        date valid_until
        boolean is_active
    }
```

---

## 📦 REST Endpoints Overview

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Public | Register new customer account |
| `POST` | `/login` | Public | Customer session authentication |
| `POST` | `/admin/authenticate` | Public | Manager session authentication |
| `GET` | `/client/movies/api/all` | Public | Retrieve active movie listings |
| `GET` | `/client/movies/api/{id}` | Public | Retrieve detailed movie attributes |
| `GET` | `/client/movies/api/theaters` | Public | List available screening theaters |
| `GET` | `/admin/theater-manager/movies` | Admin | Manager movie inventory |
| `POST` | `/admin/theater-manager/create-movie` | Admin | Create new movie with poster and schedule |
| `POST` | `/admin/theater-manager/edit-movie/{id}` | Admin | Update existing movie details |
| `POST` | `/admin/theater-manager/movie/{id}/toggle-status` | Admin | Toggle movie visibility |
| `POST` | `/admin/theater-manager/movie/{id}/delete` | Admin | Remove movie from catalog |
| `GET` | `/admin/user-manager/api/users` | Admin | List customer accounts |
| `POST` | `/logout` | Authenticated | Terminate session & clear cookies |

---

## 👨‍💻 Author

* **Kushan Dewmina**
  * GitHub: [@devbykushan](https://github.com/devbykushan)
  * Repository: [Web-based-Movie-Reservation-System](https://github.com/devbykushan/Web-based-Movie-Reservation-System)

---

## 📄 License

This project is licensed under the **MIT License** - feel free to use, modify, and distribute for educational and commercial purposes.
