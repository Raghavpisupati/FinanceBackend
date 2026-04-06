# Finance Data Processing and Access Control Backend

## Overview

This project is a backend system for managing financial records with role-based access control. It allows users to track income and expenses, apply filters, and view analytical summaries. The system is designed with proper authentication, authorization, and data validation.

---

## Features

### 1. Authentication

* User registration and login
* JWT-based authentication
* Password hashing using bcrypt

---

### 2. User & Role Management

* Roles: Viewer, Analyst, Admin
* Role-based access using middleware
* Admin can update user roles
* User active/inactive status supported

---

### 3. Expense Management (CRUD)

* Add expense or income
* View personal expenses
* Update expense
* Delete expense
* Each record includes:

  * amount
  * type (income/expense)
  * category
  * date
  * note

---

### 4. Dashboard & Analytics

* Total expense calculation
* Net balance (income - expense)
* Category-wise aggregation
* Recent transactions

---

### 5. Filtering

* Filter by category
* Filter by type
* Filter by date range

---

### 6. Validation & Error Handling

* Input validation for required fields
* Proper HTTP status codes:

  * 200 OK
  * 400 Bad Request
  * 401 Unauthorized
  * 403 Forbidden
  * 404 Not Found
  * 500 Internal Server Error

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (Authentication)
* Bcrypt (Password hashing)

---

## Project Structure

src/
 ├── config/
 │    └── db.js
 ├── controllers/
 │    ├── authcontroller.js
 │    ├── usercontroller.js
 │    └── expensecontroller.js
 ├── middleware/
 │    ├── authmiddleware.js
 │    └── rolemiddleware.js
 ├── models/
 │    ├── User.js
 │    └── Expense.js
 ├── routes/
 │    ├── authRoutes.js
 │    ├── userRoutes.js
 │    └── expenseroutes.js
 ├── app.js
server.js

---

## Setup Instructions

### 1. Install Dependencies

npm install

### 2. Environment Variables

Create a `.env` file in the root directory:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

---

### 3. Run the Server

```
npm run dev
```

Server will start on:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

* POST /api/auth/register
* POST /api/auth/login

---

### User Management

* GET /api/users/profile
* PUT /api/users/role/:id (Admin only)
* PUT /api/users/status/:id (Admin only)

---

### Expense Management

#### CRUD

* POST /api/expense/add
* GET /api/expense/my
* PUT /api/expense/:id
* DELETE /api/expense/:id

#### Analytics

* GET /api/expense/total
* GET /api/expense/category
* GET /api/expense/balance
* GET /api/expense/recent

#### Filtering

* GET /api/expense/filter?category=Food&type=expense

---

## Authorization

Protected routes require a token:

Authorization: Bearer <token>

---

## Key Design Decisions

* Separation of concerns using MVC structure
* Middleware-based authentication and authorization
* MongoDB aggregation for analytics
* Secure password handling with hashing

---

## Conclusion

This project demonstrates a complete backend system with authentication, role-based access control, CRUD operations, and data analytics. It reflects real-world backend development practices and clean API design.
