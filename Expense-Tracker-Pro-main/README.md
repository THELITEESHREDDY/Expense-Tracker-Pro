<div align="center">

# 💰 Expense Tracker Pro — Smart Finance Manager

A full-stack **MERN** web app for managing personal finances — track income & expenses, set monthly budgets by category, and visualize spending trends, with a React frontend backed by a real Node.js/Express API connected to MongoDB Atlas.   
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#-license)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Project Structure](#-project-structure) • [Routes](#-routes) • [API](#-api-reference) • [Screenshots](#-screenshots) • [Roadmap](#-roadmap)

</div>

---

## 📖 About

**Expense Tracker Pro** is a single-page application built with React that gives users a clean dashboard to manage their day-to-day finances — add income or expenses, organize them by category, set monthly budgets, and instantly see spending trends through interactive charts.

It's built as a full-stack learning/portfolio project to demonstrate real-world MERN concepts: protected routing, context-based auth, a real Express REST API, MongoDB Atlas as the persistence layer via Mongoose, and chart-driven reporting with Recharts.

## ✨ Features

| | |
|---|---|
| 🔐 **User Authentication** | Register and log in; protected routes guard the entire dashboard |
| 📊 **Dashboard Overview** | At-a-glance summary of income, expenses, and balance |
| 💸 **Transaction Management** | Add, edit, and delete income/expense entries with category, date, and payment method |
| 🗂️ **Category-Based Organization** | Every transaction is tagged with a color-coded category (income, expense, or both) |
| 📅 **Monthly Budgets** | Set a budget per month and track how spending measures up against it |
| 📈 **Visual Reports** | Monthly & yearly spending trends rendered with Recharts |
| 👤 **Profile & Settings** | Update personal details and profile photo |
| ⚡ **Fast Dev Experience** | Vite-powered React frontend with instant HMR |

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router 7, Vite, Bootstrap 5, Recharts, Axios |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB Atlas |
| Auth | Context-based auth with protected routes |
| Tooling | oxlint, dotenv, morgan, cors, uuid |

## 🖥️ App Walkthrough

```mermaid
flowchart LR
    A["/"] --> B["/login"]
    A --> C["/register"]
    B -->|authenticated| D["/dashboard"]
    D --> E["/dashboard/expenses<br/>💸 All Transactions"]
    D --> F["/dashboard/add<br/>➕ Add Transaction"]
    E -->|edit| G["/dashboard/edit/:id"]
    D --> H["/dashboard/reports<br/>📈 Monthly & Yearly Reports"]
    D --> I["/dashboard/settings<br/>👤 Profile & Settings"]
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster

### 1. Clone the repository

```bash
git clone https://github.com/THELITEESHREDDY/Expense-Tracker-Pro.git
cd Expense-Tracker-Pro
```

### 2. Set up the backend

```bash
cd server
npm install
cp .env.example .env      # add your own MongoDB Atlas URI here
npm run seed               # loads demo data into your database
npm run dev                 # runs on http://localhost:5051
```

### 3. Set up the frontend

In a **second terminal**:

```bash
cd client
npm install
cp .env.example .env       # defaults to http://localhost:5051, fine as-is
npm run dev                  # runs on http://localhost:5173
```

Then open your browser at **[http://localhost:5173](http://localhost:5173)** 🎉

## 📁 Project Structure

```
Expense-Tracker-Pro/
├── client/                     # React + Vite frontend
│   ├── public/
│   └── src/
│       ├── pages/              # Landing, Login, Register, Dashboard, Expenses,
│       │                       # AddExpense, EditExpense, Reports, Settings
│       ├── components/         # Reusable UI (common/, ProtectedRoute, etc.)
│       ├── context/             # Auth & Expense context providers
│       ├── hooks/               # Custom hooks (e.g. useExpenseStats)
│       ├── services/            # Axios API client
│       └── App.jsx              # Route definitions
└── server/                     # Express + MongoDB Atlas backend
    ├── models/                  # User, Transaction, Category, Budget (Mongoose)
    ├── routes/                  # REST endpoints
    ├── config/                  # DB connection
    ├── seed.js                  # Seeds demo data into Atlas
    └── server.js                # App entry point
```

## 📸 Screenshots

## Landing Page
![Landing](Screenshots/Index.png)

## Landing — Features
![Landing Features](Screenshots/Index%28Features%29.png)

## Landing — How It Works
![Landing How It Works](Screenshots/Index%28Work%29.png)

## Login
![Login](Screenshots/Login.png)

## Sign Up
![Sign Up](Screenshots/Sign-Up.png)

## Dashboard
![Dashboard 1](Screenshots/Dashboard-1.png)

![Dashboard 2](Screenshots/Dashboard-2.png)

## Transactions
![Transactions](Screenshots/Transactions.png)

## Add Expense
![Add Expense](Screenshots/Add-Expense.png)

## Add Income
![Add Income](Screenshots/Add-Income.png)

## Monthly Report
![Monthly Report](Screenshots/Monthly-Report.png)

## Yearly Report
![Yearly Report](Screenshots/Yearly-Report.png)

## Profile
![Profile](Screenshots/Profile.png)
## 🧭 Routes

| Path | Component | Description |
|---|---|---|
| `/` | `Landing` | Public landing page |
| `/login` | `Login` | User login |
| `/register` | `Register` | User registration |
| `/dashboard` | `Dashboard` | Overview of income, expenses & balance (protected) |
| `/dashboard/expenses` | `Expenses` | Full list of transactions |
| `/dashboard/add` | `AddExpense` | Form to add a new transaction |
| `/dashboard/edit/:id` | `EditExpense` | Edit an existing transaction |
| `/dashboard/reports` | `Reports` | Monthly & yearly spending charts |
| `/dashboard/settings` | `Settings` | Profile & account settings |

All `/dashboard/*` routes are wrapped in a `ProtectedRoute` component and require an authenticated user.

## 🔌 API Reference

The server exposes a REST API on `http://localhost:5051`, backed by Mongoose models in MongoDB Atlas.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | Get all users (or filter by `?email=`) |
| `GET` | `/users/:id` | Get a single user |
| `POST` | `/users` | Register a new user |
| `PUT` | `/users/:id` | Update user profile |
| `GET` | `/transactions` | Get all transactions |
| `GET` | `/transactions/:id` | Get a single transaction |
| `POST` | `/transactions` | Add a new transaction |
| `PUT` | `/transactions/:id` | Update a transaction |
| `DELETE` | `/transactions/:id` | Delete a transaction |
| `GET` | `/categories` | Get all categories |
| `GET` | `/budgets` | Get all budgets |
| `POST` | `/budgets` | Create a monthly budget |
| `PUT` | `/budgets/:id` | Update a monthly budget |

**Transaction object shape:**

```json
{
  "id": "b1e4c2f0-...",
  "userId": "u1",
  "type": "expense",
  "title": "Groceries",
  "category": "Food",
  "amount": 1250,
  "date": "2026-07-10",
  "notes": "Weekly shopping",
  "paymentMethod": "UPI"
}
```

**Budget object shape:**

```json
{
  "id": "9f2a6d31-...",
  "userId": "u1",
  "month": "2026-07",
  "amount": 15000
}
```

## 🔒 Environment Variables

Neither `.env` file is committed — copy the provided `.env.example` files and fill in your own values.

**server/.env**
```
PORT=5051
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/expense-tracker-pro
```

**client/.env**
```
VITE_API_URL=http://localhost:5051
```

## 🗺️ Roadmap

- [ ] Recurring transactions
- [ ] CSV export
- [ ] Multi-currency support
- [ ] Dark mode
- [ ] Password hashing (bcrypt) for production-grade auth

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the **MIT License**.

