# ⭐ StoreRate – Store Rating Web App

A full-stack web app where users can **rate stores from 1 to 5**.
There is **one login page for everyone**, and what you see after login depends on your **role**.

> Built with **React + Express.js + MySQL**

---

## 🎥 Demo Video

[![Watch the demo video](https://img.youtube.com/vi/SQmCB6TsjpA/maxresdefault.jpg)](https://youtu.be/SQmCB6TsjpA)

> Click the image to watch the full walkthrough (Admin, Normal User, Store Owner).

---

## 📸 Screenshots

### Login

<p align="center">
  <img src="screenShot/login.png" alt="Login page" width="60%" />
</p>

### Admin

<p align="center">
  <img src="screenShot/admin_dashboard.png" alt="Admin dashboard" width="90%" />
</p>

<p align="center">
  <img src="screenShot/listing.png" alt="Admin users list with filters" width="45%" />
  &nbsp;
  <img src="screenShot/stores.png" alt="Admin stores list" width="45%" />
</p>

### Normal User

<p align="center">
  <img src="screenShot/user_dashboard.png" alt="User store list with ratings" width="90%" />
</p>

---

## 📌 Table of Contents

- [⭐ StoreRate – Store Rating Web App](#-storerate--store-rating-web-app)
  - [🎥 Demo Video](#-demo-video)
  - [📸 Screenshots](#-screenshots)
    - [Login](#login)
    - [Admin](#admin)
    - [Normal User](#normal-user)
  - [📌 Table of Contents](#-table-of-contents)
  - [1. What does this app do?](#1-what-does-this-app-do)
  - [2. Who can use it? (3 Roles)](#2-who-can-use-it-3-roles)
    - [👑 System Administrator](#-system-administrator)
    - [🙋 Normal User](#-normal-user)
    - [🏪 Store Owner](#-store-owner)
  - [3. Tech Stack](#3-tech-stack)
  - [4. How the app works (Big Picture)](#4-how-the-app-works-big-picture)
  - [5. Database Design](#5-database-design)
    - [Table: `users`](#table-users)
    - [Table: `stores`](#table-stores)
    - [Table: `ratings`](#table-ratings)
    - [Why is there no "average rating" column?](#why-is-there-no-average-rating-column)
  - [6. Backend Explained](#6-backend-explained)
    - [Important backend files](#important-backend-files)
    - [Safety in the backend](#safety-in-the-backend)
  - [7. Frontend Explained](#7-frontend-explained)
    - [How a list page works (same pattern everywhere)](#how-a-list-page-works-same-pattern-everywhere)
  - [8. How Login Works](#8-how-login-works)
  - [9. How Rating Works](#9-how-rating-works)
  - [10. Form Validation Rules](#10-form-validation-rules)
  - [11. How to Run the Project](#11-how-to-run-the-project)
    - [What you need](#what-you-need)
    - [Step 1 — Clone](#step-1--clone)
    - [Step 2 — Create the database](#step-2--create-the-database)
    - [Step 3 — Start the backend](#step-3--start-the-backend)
    - [Step 4 — Start the frontend (new terminal)](#step-4--start-the-frontend-new-terminal)
    - [Common problems](#common-problems)
  - [12. Test Accounts](#12-test-accounts)
  - [13. API List](#13-api-list)
  - [14. Folder Structure](#14-folder-structure)
  - [15. Design Decisions](#15-design-decisions)
  - [👤 Author](#-author)

---

## 1. What does this app do?

- Stores are registered on the platform.
- Normal users can see all stores and **give a rating (1 to 5 stars)**.
- Store owners can see **who rated their store** and their **average rating**.
- The admin manages everything: **users, stores, and a dashboard with totals**.

---

## 2. Who can use it? (3 Roles)

### 👑 System Administrator

| Can do | Where |
|---|---|
| See total users, total stores, total ratings | Dashboard |
| Add normal users, admins and store owners | Add User page |
| Add stores (and link them to an owner) | Add Store page |
| See all users (Name, Email, Address, Role) | Users page |
| See all stores (Name, Email, Address, Rating) | Stores page |
| Filter by Name, Email, Address, Role | Users / Stores page |
| See full user details (+ rating if store owner) | User Details page |
| Log out | Navbar |

### 🙋 Normal User

| Can do | Where |
|---|---|
| Sign up and log in | Signup / Login page |
| See all stores with overall rating + their own rating | Stores page |
| Search stores by name and address | Stores page |
| Submit a rating (1–5) | Stores page |
| Change (modify) their rating | Stores page |
| Update password | Password page |
| Log out | Navbar |

### 🏪 Store Owner

| Can do | Where |
|---|---|
| Log in | Login page |
| See average rating of their store | My Store page |
| See list of users who rated their store | My Store page |
| Update password | Password page |
| Log out | Navbar |

> ✅ Every table in the app supports **sorting** (click a column header: ↑ ascending, ↓ descending).

---

## 3. Tech Stack

| Part | Technology | Why |
|---|---|---|
| Frontend | React (Vite) | fast setup, component-based UI |
| Routing | React Router | different pages for different roles |
| API calls | Axios | easy requests + auto-attach login token |
| Backend | Node.js + Express.js | simple and popular for REST APIs |
| Database | MySQL 8 | relational data (users ↔ stores ↔ ratings) |
| Login | JWT (JSON Web Token) | one token works for all roles |
| Password safety | bcrypt | passwords are never stored as plain text |

---

## 4. How the app works (Big Picture)

```
┌──────────────┐      HTTP request       ┌──────────────┐      SQL query      ┌──────────┐
│   React      │  ───────────────────▶   │   Express    │  ───────────────▶   │  MySQL   │
│  (frontend)  │                         │  (backend)   │                     │ database │
│  port 5173   │  ◀───────────────────   │  port 5000   │  ◀───────────────   │          │
└──────────────┘      JSON response      └──────────────┘       rows          └──────────┘
```

**Example: a user opens the Stores page**

1. React calls `GET /api/stores` (Axios adds the login token automatically).
2. Express checks: *Is the user logged in? Is the role USER?*
3. The controller asks the model for the store list.
4. The model runs a SQL query (with average rating + this user's rating).
5. MySQL returns rows → Express sends JSON → React shows the table.

---

## 5. Database Design

There are only **3 tables**.

```
users ──────────┐
  id            │ owner_id
  name          ▼
  email      stores
  password     id
  address      name
  role         email
               address
               owner_id ──▶ users.id
                  │
                  │ store_id
                  ▼
ratings
  id
  user_id  ──▶ users.id
  store_id ──▶ stores.id
  rating (1 to 5)
```

### Table: `users`

One table for **all roles**. The `role` column decides what a person can do.

| Column | Meaning |
|---|---|
| `role` | `ADMIN`, `USER` or `OWNER` (default `USER`) |
| `email` | must be unique |
| `password` | stored as a **bcrypt hash**, never plain text |

### Table: `stores`

| Column | Meaning |
|---|---|
| `owner_id` | the store owner (a user with role OWNER). **Unique** → one owner = one store |

### Table: `ratings`

| Rule | Why |
|---|---|
| `UNIQUE (user_id, store_id)` | a user can rate a store **only once** (then they modify it) |
| `CHECK (rating BETWEEN 1 AND 5)` | the database itself blocks wrong ratings |
| `ON DELETE CASCADE` | if a user or store is deleted, their ratings are deleted too |

### Why is there no "average rating" column?

The average is **calculated live** with `AVG(rating)`. If we stored it, we would have to update it every time someone rates, and it could become wrong. Calculating it is always correct.

---

## 6. Backend Explained

Every request goes through the same steps:

```
Request → Route → Middleware → Controller → Model → MySQL
```

| Layer | Job | Example |
|---|---|---|
| **Route** | matches the URL | `POST /api/auth/login` → `login()` |
| **Middleware** | checks login and role | "Is this user an ADMIN?" |
| **Controller** | validates input, decides what to do, sends the response | "Email already used → send 409" |
| **Model** | only talks to the database (SQL) | `SELECT * FROM users WHERE email = ?` |

### Important backend files

| File | What it does |
|---|---|
| `config/db.js` | connects to MySQL (connection pool) |
| `utils/validate.js` | checks name, email, address, password, rating |
| `utils/generateToken.js` | creates the JWT login token |
| `middleware/authMiddleware.js` | `verifyToken` (logged in?) + `allowRoles` (right role?) |
| `models/*.js` | all SQL queries |
| `controllers/*.js` | logic for auth, admin, user, owner |
| `routes/*.js` | API URLs |
| `scripts/seeds.js` | adds a default admin + sample data |

### Safety in the backend

- **SQL injection protection** → all values use `?` placeholders.
- **Safe sorting** → only allowed column names can be used in `ORDER BY`.
- **Role check on every protected API** → even if someone skips the frontend, the API returns `403`.

---

## 7. Frontend Explained

| File / Folder | What it does |
|---|---|
| `api/axios.js` | one Axios setup. Adds the token to every request. Logs out if the token expires. |
| `context/AuthContext.jsx` | stores who is logged in. Gives `login()`, `signup()`, `logout()` to all pages. |
| `components/ProtectedRoute.jsx` | blocks pages if not logged in or wrong role |
| `components/Navbar.jsx` | shows links based on role + logout button |
| `components/DataTable.jsx` | reusable table with sorting arrows |
| `components/FilterBar.jsx` | reusable search / filter inputs |
| `components/StarRating.jsx` | clickable ★★★★★ |
| `components/RatingCell.jsx` | stars + Submit / Update button for one store |
| `components/RatingBadge.jsx` | shows a rating like **★ 4.5** |
| `pages/` | all screens (auth, admin, user, owner, common) |
| `utils/validate.js` | same validation rules as the backend |

### How a list page works (same pattern everywhere)

```
1. Page keeps: rows, filters, sortBy, order
2. useEffect calls the API whenever filters / sortBy / order change
3. FilterBar  → changes filters  → API is called again
4. DataTable  → changes sorting  → API is called again
```

---

## 8. How Login Works

```
1. User types email + password
2. Backend finds the user and checks the password with bcrypt
3. Backend creates a JWT token  →  { id, role }
4. React saves the token in localStorage
5. Axios sends the token with every request:  Authorization: Bearer <token>
6. Backend reads the token → knows who you are and your role
```

**After login, each role goes to its own page:**

| Role | Goes to |
|---|---|
| ADMIN | `/admin` |
| USER | `/stores` |
| OWNER | `/owner` |

**Logout** → React deletes the token. (JWT has no server session, so there is nothing to delete on the backend.)

**Page refresh** → React calls `/api/auth/me` to check the saved token is still valid, so you stay logged in.

---

## 9. How Rating Works

| Situation | Button shown | API called |
|---|---|---|
| User has **not** rated the store | **Submit rating** | `POST /api/stores/:id/rating` |
| User **already** rated the store | **Update rating** | `PUT /api/stores/:id/rating` |

**Rating is protected in 3 places:**

1. Frontend → you can only pick 1 to 5 stars
2. Backend → `validateRating` rejects anything else
3. Database → `CHECK (rating BETWEEN 1 AND 5)` + `UNIQUE (user_id, store_id)`

After saving, the backend sends back the **new average**, so the table updates instantly without reloading.

---

## 10. Form Validation Rules

These rules are checked on **both frontend and backend**.

| Field | Rule |
|---|---|
| Name | 20 to 60 characters |
| Address | max 400 characters |
| Password | 8 to 16 characters, at least **1 uppercase** letter and **1 special** character |
| Email | normal email format (`name@site.com`) |
| Rating | whole number from 1 to 5 |

> **Why both?** Frontend = instant feedback for the user. Backend = real protection (someone could call the API directly with Postman).

---

## 11. How to Run the Project

### What you need

- Node.js 18 or newer
- MySQL 8.0.16 or newer

### Step 1 — Clone

```bash
git clone https://github.com/Arvind-Vishwa/store-rating-app.git
cd store-rating-app
```

### Step 2 — Create the database

```bash
mysql -u root -p
```

```sql
source Backend/db/schema.sql;
exit;
```

### Step 3 — Start the backend

```bash
cd Backend
npm install
```

Create a file called `.env` inside `Backend`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating
JWT_SECRET=any_long_random_text
```

Add sample data, then start:

```bash
npm run seed
npm run dev
```

✅ You should see `MySQL connected` and `Server running on http://localhost:5000`

### Step 4 — Start the frontend (new terminal)

```bash
cd frontend
npm install
```

Create a file called `.env` inside `frontend`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start:

```bash
npm run dev
```

✅ Open **http://localhost:5173**

### Common problems

| Problem | Fix |
|---|---|
| `Access denied for user 'root'` | wrong `DB_PASSWORD` in `Backend/.env` |
| `Unknown database 'store_rating'` | run `schema.sql` again (Step 2) |
| `sha256_password ... RSA public key` | `allowPublicKeyRetrieval: true` is set in `db.js` for local MySQL 8.4 |
| Login says "Invalid email or password" | run `npm run seed` from the `Backend` folder |
| Frontend can't reach backend | backend not running, or restart the frontend after editing `.env` |

---

## 12. Test Accounts

Created by `npm run seed`:

| Role | Email | Password |
|---|---|---|
| Admin | admin@storerating.com | Admin@123 |
| Store Owner | owner1@storerating.com | Owner@123 |
| Store Owner | owner2@storerating.com | Owner@123 |
| Normal User | user1@storerating.com | User@1234 |
| Normal User | user2@storerating.com | User@1234 |

---

## 13. API List

| Method | URL | Who | What it does |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | create normal user account |
| POST | `/api/auth/login` | Public | login (all roles) |
| GET | `/api/auth/me` | Logged in | get current user |
| PUT | `/api/auth/password` | Logged in | update password |
| GET | `/api/admin/dashboard` | Admin | total users, stores, ratings |
| GET | `/api/admin/users` | Admin | list users (filter + sort) |
| POST | `/api/admin/users` | Admin | add user / admin / owner |
| GET | `/api/admin/users/:id` | Admin | user details |
| GET | `/api/admin/stores` | Admin | list stores (filter + sort) |
| POST | `/api/admin/stores` | Admin | add store |
| GET | `/api/stores` | User | stores + overall rating + my rating |
| POST | `/api/stores/:id/rating` | User | submit rating |
| PUT | `/api/stores/:id/rating` | User | modify rating |
| GET | `/api/owner/dashboard` | Owner | average rating + raters list |

**Filter & sort example:**

```
GET /api/admin/users?role=OWNER&name=amit&sortBy=email&order=desc
```

---

## 14. Folder Structure

```
rating_store/
│
├── Backend/
│   ├── db/
│   │   └── schema.sql            ← creates the 3 tables
│   ├── scripts/
│   │   └── seeds.js              ← default admin + sample data
│   └── src/
│       ├── config/db.js          ← MySQL connection
│       ├── models/               ← SQL queries
│       │   ├── userModel.js
│       │   ├── storeModel.js
│       │   └── ratingModel.js
│       ├── controllers/          ← logic
│       │   ├── authController.js
│       │   ├── adminController.js
│       │   ├── userController.js
│       │   └── ownerController.js
│       ├── routes/               ← URLs
│       ├── middleware/
│       │   └── authMiddleware.js ← login + role check
│       ├── utils/
│       │   ├── validate.js
│       │   └── generateToken.js
│       └── server.js             ← starts the app
│
├── frontend/
│   └── src/
│       ├── api/axios.js
│       ├── context/AuthContext.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Layout.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── DataTable.jsx
│       │   ├── FilterBar.jsx
│       │   ├── StarRating.jsx
│       │   ├── RatingCell.jsx
│       │   └── RatingBadge.jsx
│       ├── pages/
│       │   ├── auth/      → Login, Signup
│       │   ├── admin/     → Dashboard, Users, Stores, Add User, Add Store, User Details
│       │   ├── user/      → Store list with rating
│       │   ├── owner/     → Owner dashboard
│       │   └── common/    → Update password
│       ├── utils/         → validate, roleHome, format
│       ├── App.jsx        → all routes
│       └── main.jsx
│
├── screenShot/            ← images used in this README
└── README.md
```

---

## 15. Design Decisions

| Decision | Reason |
|---|---|
| One `users` table with a `role` column | the task needs a single login system for all roles |
| Average rating calculated with `AVG()` | always correct, no extra column to keep in sync |
| One store per owner (`UNIQUE owner_id`) | the owner dashboard shows "their store" |
| Separate POST (submit) and PUT (modify) for ratings | the task lists them as two separate options |
| Sorting done in MySQL | fast and correct; only whitelisted columns allowed |
| Validation on frontend **and** backend | better user experience + real security |
| Logout on the frontend | JWT is stateless; removing the token logs the user out |
| Same name rule (20–60) for store names | the task lists Name validation as a general form rule |
| Models separated from controllers | clean code: SQL in one place, logic in another |

---

## 👤 Author

**Arvind Vishwa** — [GitHub](https://github.com/Arvind-Vishwa)