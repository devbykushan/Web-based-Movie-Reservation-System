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

---

</div>

## 🌟 Overview

**CineVista** is a full-featured online cinema booking management system designed for both moviegoers and cinema administrators. It provides an intuitive client booking journey—from discovering latest releases and picking custom showtimes to selecting seats on a live theater floor grid, redeeming promotional discount vouchers, simulated payment processing, and receiving a cryptographically verifiable **QR Code e-ticket**.

On the administrative end, CineVista implements a comprehensive **Role-Based Access Control (RBAC)** architecture featuring dedicated manager dashboards for theater layouts, live movie management, marketing campaigns, and customer user registries.

---

## 🛠️ Tech Stack & Technologies Used

- **Backend Framework:** Spring Boot 3.2.0 (Java 17 / 21)
- **Database & ORM:** MySQL 8.0+, Spring Data JPA, Hibernate 6
- **Security:** Spring Security 6 (BCrypt Password Hashing, Session Management)
- **Frontend & Templating:** Thymeleaf, HTML5, CSS3, JavaScript (ES6+)
- **UI & Styling:** Bootstrap 5.3, FontAwesome 6, Google Poppins Fonts
- **QR Code Generation:** Google ZXing (Zebra Crossing) 3.5.2
- **Email Service:** Spring Boot Starter Mail (JavaMail API)
- **Build Tool:** Apache Maven

---

## ✨ Key Capabilities

- **Movie Discovery:** Dynamic catalog browsing, genre filtering, and synopsis previews.
- **Interactive Seat Reservation:** Visual cinema hall floor layout with Regular, VIP, and Couple seating tiers.
- **Promo & Discounts:** Voucher code application with percentage and fixed amount discounts.
- **E-Tickets & QR Codes:** Instant digital booking passes with verifiable QR codes.
- **Multi-Role Administration:**
  - **Theater Manager:** Configure screening halls, generate seat layouts, and manage movies.
  - **User Manager:** Customer accounts oversight and activity monitoring.
  - **Marketing Manager:** Promotional coupon creation and campaign management.

---

## 🔑 Demo Access

| Role | Username | Password |
| :--- | :--- | :--- |
| **Customer** | `testuser` | `password123` |
| **Theater Manager** | `laym` | `laym123` |
| **User Manager** | `usem` | `usem123` |
| **Marketing Manager** | `finm` | `finm123` |

---

## 📄 License

This project is licensed under the **MIT License**.
