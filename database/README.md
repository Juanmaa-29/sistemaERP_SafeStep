# SafeStep ERP - Database

This directory contains the SQL script required to initialize the SafeStep ERP database.

---

## Contents

```
database/
│
├── SafeStepBD.sql
└── README.md
```

---

## Database Requirements

- MySQL Server

---

## Import Database

1. Create a new database.

```sql
CREATE DATABASE safestep_erp;
```

2. Select the database.

```sql
USE safestep_erp;
```

3. Execute the SQL script:

```
SafeStepBD.sql
```

---

## Prisma Synchronization

After importing the database, navigate to the backend directory and execute:

```bash
npx prisma generate
```

If changes are made directly to the database schema:

```bash
npx prisma db pull
npx prisma generate
```

---

## Notes

The SQL script contains the database structure and demo data required by the application.

Make sure the database is imported before starting the backend.