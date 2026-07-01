# SafeStep ERP - Backend

Backend service for **SafeStep ERP**, developed with Node.js, TypeScript, Prisma ORM and MySQL.

This API is responsible for handling all business logic, data persistence and communication with the frontend.

---

## Technologies

- Node.js 24.10.0
- npm 11.6.1
- Prisma ORM 7.8.0
- TypeScript
- MySQL

---

## Requirements

- Node.js v24.10.0
- npm v11.6.1
- MySQL Server
- Prisma ORM 7.8.0

---

## Installation

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file inside the backend directory.

Example:

```env
DATABASE_URL="mysql://username:password@localhost:3306/safestep_erp"
PORT=3000
```


## Database Setup

Import the SQL file located in:

```
database/SafeStepBD.sql
```

After importing the database, generate the Prisma Client:

```bash
npx prisma generate
```

only If the database schema changes:

```bash
npx prisma db pull
npx prisma generate
```

---

## Run Development Server

```bash
npm run dev
```

If your project uses another script, check the available scripts:

```bash
npm run
```

---


## Project Structure

```
backend/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   └── index.ts
│
├── package.json
├── prisma.config.ts
├── tsconfig.json
└── README.md
```

---

## Notes

The backend requires a valid MySQL connection before starting the API.