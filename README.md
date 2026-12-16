# Smart Placement Management System

A beginner-friendly full-stack starter project using React and Java Spring Boot.

## Requirements
- JDK 17+
- Node.js LTS and npm
- MySQL 8+
- VS Code or IntelliJ IDEA

## Project structure
- `frontend/` - React + Vite interface
- `placement-backend/` - Spring Boot REST API
- `database/` - optional SQL setup

## 1. Create the database
Run in MySQL Workbench:
```sql
CREATE DATABASE placement_db;
```

## 2. Configure the backend
Edit `placement-backend/src/main/resources/application.properties`.
Set `spring.datasource.username` and `spring.datasource.password` for your local MySQL account.
For safer configuration, set environment variables `DB_USERNAME` and `DB_PASSWORD` instead.

## 3. Start the backend
Open a terminal in `placement-backend`:
- Windows: `mvnw.cmd spring-boot:run`
- macOS/Linux: `./mvnw spring-boot:run`

The API runs at http://localhost:8080.
Try `GET http://localhost:8080/api/students`.

## 4. Start the frontend
Open another terminal in `frontend`:
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Included functionality
- Add a student profile
- List saved student profiles
- Delete a student profile
- React UI connected to the Java REST API

## Important
This is a starter implementation, not a production-ready placement platform. Authentication, role-based access, company/job CRUD, application tracking, tests, and deployment are future development steps. Do not commit passwords, API keys, `.env` files, or real student personal data.
