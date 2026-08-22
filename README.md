# CineVista - Web-based Movie Reservation System 🎬🍿

A modern, decoupled full-stack movie reservation platform built with **Spring Boot 3 (Java 17/21)** backend and **React 18 + Vite** frontend.

---

## 🌟 Key Features

- **Movie Exploration & Filtering**: Search blockbuster movies, filter by genre (Sci-Fi, Action, Drama, Animation, Thriller), and view movie synopsis, duration, cast, director, and ratings.
- **Showtime & Theater Picker**: Select from IMAX Laser, Dolby Atmos, and VIP Gold Class halls across multiple dates and daily screening slots.
- **Interactive Curved Seat Picker**: Dynamic cinema screen projection with real-time seat availability, VIP recliner rows, regular seats, and 5-minute reservation timer.
- **Promotions & Discount Engine**: Real-time promo code validation (`CINEMA20` for 20% off, `WELCOME10` for 10% off, `VIP500` for LKR 500 flat discount).
- **Simulated Checkout & Payment**: Multi-tier order summary calculation, card/wallet payment simulation, and instant confirmation.
- **Digital Ticket Pass with QR Code**: Perforated cinema pass design, tear-off notch, QR code for entrance verification, and Print/Save ticket action.
- **Customer Reservation History**: View past and active bookings with 1-click cancellation and ticket viewing.
- **Multi-Role Management Portals**:
  - **Theater Manager**: Add new movies, set showtimes and pricing, inspect theater seat layouts.
  - **Marketing Manager**: Create and manage promo coupons, toggle active status.
  - **User Manager**: Inspect registered customer accounts and activity.

---

## 🚀 Quick Start Guide

### 1. Start the Spring Boot Backend (Port 8080)
From the project root directory:

```bash
mvn spring-boot:run
```

Or using Maven wrapper:
```bash
./mvnw spring-boot:run
```

*The backend includes an automatic data seeder (`DataInitializer`) that will automatically populate sample movies, theaters, seat grids, discount coupons, and user accounts on initial startup.*

### 2. Start the React + Vite Frontend (Port 5173)
In a new terminal window, navigate to the `frontend/` directory:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 Demo Accounts & Credentials

You can use the 1-click login buttons in the Sign In modal or enter the credentials below:

| Role | Username | Password | Access / Permissions |
| :--- | :--- | :--- | :--- |
| **Customer** | `demo_user` | `password123` | Book tickets, view reservations, digital pass |
| **Theater Manager** | `laym` | `laym123` | Add/manage movies, view theater seat grids |
| **Marketing Manager** | `finm` | `finm123` | Create and activate discount coupons |
| **User Manager** | `usem` | `usem123` | Manage registered customer profiles |

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Authenticate customer or manager |
| `POST` | `/api/auth/register` | Register customer account |
| `GET` | `/api/auth/me` | Get current session user |
| `GET` | `/api/movies` | List movies (optional `?search=&genre=`) |
| `POST` | `/api/movies` | Create new movie (Admin) |
| `DELETE` | `/api/movies/{id}` | Delete movie (Admin) |
| `GET` | `/api/theaters` | List cinema theaters |
| `GET` | `/api/theaters/{id}/seats` | Get seat grid with live occupancy |
| `POST` | `/api/bookings` | Create pending seat reservation |
| `GET` | `/api/bookings/my` | Get user booking history |
| `POST` | `/api/bookings/{ref}/cancel` | Cancel booking & release seats |
| `POST` | `/api/coupons/apply` | Validate promo code & compute discount |
| `GET` | `/api/coupons` | List all discount coupons |
| `POST` | `/api/payment/process` | Process payment & generate ticket |
| `GET` | `/api/admin/stats` | System overview analytics |
