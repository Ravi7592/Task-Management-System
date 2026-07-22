# Task Management System

## Setup

### 1. Database
mysql -u root -p < database/dataschema.sql
cd backend && npm run seed   # generates admin@test.com / 123456 with a real bcrypt hash

### 2. Backend
cd backend
cp .env.example .env   # fill in DB credentials + JWT secret
npm install
npm run dev             # http://localhost:5000

### 3. Frontend
cd frontend
npm install
npm run dev             # http://localhost:5173

## Default login
Email: admin@test.com
Password: 123456