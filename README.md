# Inventory Management System (IMS)

## Project Overview

The Inventory Management System (IMS) is a Java Spring Boot Microservices application developed as a Capstone Project.

The application helps manage:

- Vendor Details
- Material Details
- Purchase Entry
- Purchase Reports

The frontend is developed using React JS, while the backend consists of multiple Spring Boot microservices communicating through REST APIs.

---

## Technology Stack

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

### Frontend
- React JS
- Axios
- HTML
- CSS
- JavaScript

### Database
- MySQL 8.x

---

## Microservices

### 1. Vendor Service
Responsible for:
- Managing Vendor Information
- Providing Vendor Details to IMS

Default Port:
```
8091
```

---

### 2. Material Service

Responsible for:

- Material Categories
- Material Types
- Units

Default Port:

```
8094
```

---

### 3. Inventory Management Service (IMS)

Responsible for:

- Purchase Entry
- Purchase Reports
- Communicating with Vendor Service
- Communicating with Material Service

Default Port:

```
8092
```

---

## Features

- Vendor Selection
- Material Category Selection
- Material Type Selection
- Unit Selection
- Purchase Entry
- Purchase Validation
- Vendor-wise Purchase Report
- Date-wise Report
- Dynamic Dropdowns
- REST API Communication between Microservices

---

## Database Configuration

Update the following properties according to your MySQL installation:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

---

## Hibernate Configuration

The project uses:

```properties
spring.jpa.hibernate.ddl-auto=create
```

Hibernate automatically:

- Creates the required tables
- Creates relationships
- Executes `import.sql`
- Inserts sample data during application startup

---

## Running the Backend

Start the services in the following order:

1. Vendor Service
2. Material Service
3. Inventory Management Service (IMS)

Ensure all services start successfully before launching the frontend.

---

## Running the Frontend

Navigate to the React project folder.

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

The application will run on:

```
http://localhost:3001
```

---

## REST APIs

### Vendor APIs

- Get Vendors

### Material APIs

- Get Categories
- Get Material Types
- Get Units

### IMS APIs

- Save Purchase
- Vendor-wise Purchase Report

---

## Project Architecture

```
React Frontend
        |
        |
        ▼
Inventory Management Service
        |
   ------------------------
   |                      |
   ▼                      ▼
Vendor Service      Material Service
   |                      |
   ▼                      ▼
 MySQL Database      MySQL Database
```

---

## Validation

Frontend validation includes:

- Vendor Required
- Material Category Required
- Material Type Required
- Brand Name Required
- Unit Required
- Quantity Required
- Purchase Amount Required
- Purchase Date Required

---

## Developed As

Java Spring Boot Microservices Capstone Project
