
# RentGuard

A full-stack property rental management platform built with React, PHP, and MySQL.

---

## Tech Stack

| Role | Technology |
|------|------------|
| Frontend | React.js |
| Styling | Bootstrap 5 |
| Forms & Validation | React Hook Form + Zod |
| HTTP Client | Axios |
| Backend | PHP |
| Database | MySQL via XAMPP |

---

## Features

### Admin Panel

- Dashboard with live stats (Total Users, Properties, Fake Listings)
- User Management — Create, Read, Update, Delete
- Property Management — Create, Read, Update, Delete
- Rental Agreements Management
- Complaints Management
- Announcements — Create, Read, Delete
- Registration Requests — Approve and Reject

### User Interface

- Login and Register
- Browse Properties with filters (city, type, max rent)
- View Announcements

---

## Request Flow

    React Form --> Axios --> PHP --> MySQL --> JSON Response --> React State

---

## Database Tables

| Table | Description |
|-------|-------------|
| users | Registered users — admins, tenants, landlords |
| properties | Property listings with city, type, rent, status |
| announcements | Platform announcements with priority and audience |
| agreements | Rental agreements between tenants and landlords |

---

## Setup and Installation

Prerequisites: XAMPP, Node.js, npm

### Step 1 — Start XAMPP

Start Apache and MySQL from the XAMPP Control Panel.

### Step 2 — Backend Setup

Copy the Rentguard_backend folder to C:/xampp/htdocs/

Open phpMyAdmin at http://localhost/phpmyadmin and run the following SQL:

    CREATE DATABASE rentguard;

    USE rentguard;

    CREATE TABLE users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      cnic VARCHAR(15) NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL,
      phone VARCHAR(15),
      email VARCHAR(100),
      status VARCHAR(20) DEFAULT 'Unverified',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE properties (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      type VARCHAR(50),
      city VARCHAR(100),
      address VARCHAR(255),
      rent INT,
      landlord VARCHAR(100),
      status VARCHAR(50),
      img VARCHAR(500),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE announcements (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      audience VARCHAR(50),
      priority VARCHAR(20),
      publishDate DATE,
      expiryDate DATE,
      body TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE agreements (
      id INT AUTO_INCREMENT PRIMARY KEY,
      tenant VARCHAR(100) NOT NULL,
      landlord VARCHAR(100) NOT NULL,
      property VARCHAR(100) NOT NULL,
      rent INT NOT NULL,
      startDate DATE,
      endDate DATE,
      status VARCHAR(50),
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

### Step 3 — Frontend Setup

    npm install
    npm run dev

---

## Default Admin Credentials

| Field | Value |
|-------|-------|
| CNIC | 1234567891234 |
| Password | password |
| Role | Admin |

---

## Project Structure

    rentguard/
    ├── src/
    │   ├── Components/
    │   │   ├── Admin/
    │   │   │   ├── Dashboard.jsx
    │   │   │   ├── Users.jsx
    │   │   │   ├── UsersContext.jsx
    │   │   │   ├── Properties.jsx
    │   │   │   ├── PropertiesContext.jsx
    │   │   │   ├── Announcements.jsx
    │   │   │   ├── AnnouncementsContext.jsx
    │   │   │   ├── Complaints.jsx
    │   │   │   ├── RentalAgreements.jsx
    │   │   │   └── Requests.jsx
    │   │   └── Userinterface/
    │   │       ├── Login.jsx
    │   │       ├── Register.jsx
    │   │       ├── Properties.jsx
    │   │       └── serviceApi.js
    │   └── App.jsx
    │
    └── Rentguard_backend/
        ├── connection.php
        ├── login.php
        ├── register.php
        ├── users.php
        ├── update_user.php
        ├── delete_user.php
        ├── get_users.php
        ├── property.php
        ├── update_property.php
        ├── delete_property.php
        ├── get_property.php
        ├── announcement.php
        ├── delete_announcement.php
        ├── get_announcements.php
        └── get_agreements.php

---

## Developer

Shahab — BCS, COMSATS University Islamabad, Abbottabad Campus

---

2025 RentGuard — Pakistan's Most Trusted Rental Platform
