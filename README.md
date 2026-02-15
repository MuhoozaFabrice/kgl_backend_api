# KGL Backend API

Express + MongoDB backend for procurement, sales, and user authentication.

## Features
- Modular routers:
  - `/procurement`
  - `/sales`
  - `/users`
- Swagger API docs at `/api-docs`
- JWT authentication with role-based access:
  - `manager`: procurement and user management
  - `sales_agent`: sales recording
- Input validation through Mongoose schema rules

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example`.
3. Start development server:
   ```bash
   npm run dev
   ```
4. Open docs:
   `http://localhost:3000/api-docs`

## Environment Variables
Use `.env.example` as template:
- `PORT`
- `NODE_ENV`
- `DATABASE_URI`
- `JWT_SECRET`

## Notes
- First user can be registered without a token (bootstrap).
- After first user, only managers can create new users.
