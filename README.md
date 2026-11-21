# CineVista - Online Movie Reservation System

A web-based cinema ticket booking and theater management platform built using Spring Boot, Thymeleaf, and MySQL.

---

## Features

### Client
- **Movie Catalog:** Browse current movies with genre filtering and synopsis.
- **Seat Reservation:** Interactive theater seating layout with Regular and VIP tiers.
- **Discounts & Coupons:** Apply promo codes for instant discounts.
- **E-Tickets:** Digital booking confirmation with generated QR code.
- **User Dashboard:** View booking history and account details.

### Administration
- **Theater & Seat Management:** Create theaters and generate custom seat layouts.
- **Movie Management:** Add, edit, activate/deactivate, and delete movies.
- **User Management:** View registered users and monitor account activity.
- **Marketing & Coupons:** Create and manage promotional discount coupons.

---

## Tech Stack

- **Backend:** Java 17+, Spring Boot 3.2, Spring Data JPA, Spring Security
- **Frontend:** Thymeleaf, Bootstrap 5, JavaScript
- **Database:** MySQL 8.0+
- **Build Tool:** Maven

---

## Project Structure

```text
CineVista/
├── backend/            # Java source code (Controllers, Services, Models, Repositories)
├── frontend/           # Thymeleaf templates (Client and Admin views)
├── database/           # MySQL database schema and SQL scripts
├── docs/               # Documentation & SQL Server backups
└── pom.xml             # Maven dependencies and configuration
```

---

## Getting Started

### 1. Prerequisites
- Java Development Kit (JDK 17 or higher)
- MySQL Server (running on port 3306)
- Apache Maven

### 2. Database Setup
Create a database in MySQL:
```sql
CREATE DATABASE moviesystem_db;
```

Update your database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/moviesystem_db?allowPublicKeyRetrieval=true&useSSL=false
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 3. Run the Application
```bash
mvn spring-boot:run
```

The application will be accessible at: `http://localhost:8080`

---

## Default Accounts

| Role | Username | Password | Dashboard URL |
| :--- | :--- | :--- | :--- |
| Customer | `testuser` | `password123` | `/client/movies` |
| Theater Manager | `laym` | `laym123` | `/admin/theater-manager` |
| User Manager | `usem` | `usem123` | `/admin/user-manager/dashboard` |
| Marketing Manager | `finm` | `finm123` | `/admin/marketing-manager` |

---

## License

This project is licensed under the MIT License.
