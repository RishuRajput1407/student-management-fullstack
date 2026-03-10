# Student Management System - Full Stack (Bonus Implementation)

This project contains both the mandatory React frontend and the **Optional Bonus** backend implementation using NestJS and PostgreSQL.

## 📁 Project Structure

The repository is divided into two main directories:

1. `student-frontend`: The React.js UI application.
2. `student-backend`: The NestJS REST API and PostgreSQL integration.

## ✨ Features Implemented

- **Frontend (React):** Student table, Add/Edit forms with validation, Delete confirmation, and Excel download functionality.
- **Backend (NestJS):** Complete REST API with GET, POST, PATCH, and DELETE endpoints.
- **Database (PostgreSQL):** Persistent data storage using TypeORM.
- **CORS Enabled:** Seamless communication between Frontend (Port 5173) and Backend (Port 3000).

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, custom CSS, `xlsx` library.
- **Backend:** NestJS, TypeORM.
- **Database:** PostgreSQL.

## 💻 How to Run the Full Stack Application

### Step 1: Database Setup

1. Ensure PostgreSQL and pgAdmin 4 are installed.
2. Open pgAdmin, login, and create a new database exactly named `studentdb`.
3. Open `student-backend/src/app.module.ts` and update the `password` field with your local PostgreSQL password.

### Step 2: Start the Backend (API)

Open a terminal and run the following commands:

```bash
cd student-backend
npm install
npm run start:dev

cd student-frontend
npm install
npm run dev
```
