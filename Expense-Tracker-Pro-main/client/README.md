# Expense Tracker Pro — Client

A professional, full-featured **income + expense tracker** built with **React + Vite**, **React Router**, a **Node.js/Express + MongoDB Atlas** REST API, and **Recharts** for data visualization. Styled with colorful gradient stat cards and a clean CRED / ET Money / Razorpay-style dashboard.

> This is the frontend only. The API server lives in `../server` — see the [top-level README](../README.md) to run both together.

## Features

- **Login / Register / Logout** — email + password auth backed by JSON Server, session persisted in `localStorage`, protected routes redirect to `/login` when logged out
- **Registration** collects full name, email, mobile number, gender, date of birth, and an optional profile photo URL, in addition to a confirmed password
- **10 pre-registered demo users**, each with their own 20–25 transactions, budget, and profile — see [Demo Logins](#demo-logins) below
- **Multi-user data isolation** — every transaction and budget is linked to a `userId`, and every API read/write is scoped to the logged-in user, so no account ever sees another account's data. When an existing user logs in, their saved transactions, budget, reports, and charts load automatically. A brand-new registered user starts at ₹0 balance / ₹0 income / ₹0 expense with empty charts, and only sees data they add themselves.
- **Income + Expense transactions** — every transaction has a `type` of `income` or `expense`, with type-appropriate categories (Salary, Freelancing, Investment for income; Food, Shopping, Grocery, Travel, Bills, Rent, Entertainment, EMI, Investment, Healthcare, Fuel, Education for expense)
- Dashboard with gradient KPI cards (**Current Balance, Total Income, Total Expense, Total Savings**), a **Monthly Budget** widget (set/edit a budget, spent vs. remaining, progress bar, and an over-budget warning), an **Income vs Expense** bar chart, an **Expense by Category** pie chart, and a **Recent Transactions** panel
- Transactions list with search, type filter, category filter, and sorting
- Add / Edit / Delete transactions (full CRUD against a REST API), with an Income/Expense toggle in the form
- **Reports page** with a Monthly / Yearly toggle:
  - Monthly: pick any month, see that month's income, expense, remaining balance, and category breakdown
  - Yearly: total yearly income/expense/savings, month-by-month income vs. expense comparison, and category breakdown
- **Profile page** showing photo, name, email, mobile, gender, DOB, and member-since date, with an edit form and a separate Change Password flow
- Styled with **Bootstrap 5** (utility classes + components) layered on top of the app's CSS variables, plus gradient stat cards, a gradient sidebar active-state, gradient auth pages, and smooth hover animations
- Client-side routing (React Router v7)
- Global state via React Context + `useReducer` (no Redux needed)

## Demo Logins

Every account below already has 20–25 realistic transactions (income + expense), a monthly budget, and a full profile across May–July 2026 — log in and the dashboard, reports, and charts populate immediately.

| Email | Password | Name |
|---|---|---|
| demo@example.com | demo1234 | Rahul Verma |
| priya@example.com | priya1234 | Priya Sharma |
| amit.kumar@example.com | amit1234 | Amit Kumar |
| sneha.reddy@example.com | sneha1234 | Sneha Reddy |
| vikram.singh@example.com | vikram1234 | Vikram Singh |
| anjali.nair@example.com | anjali1234 | Anjali Nair |
| rohan.mehta@example.com | rohan1234 | Rohan Mehta |
| kavya.iyer@example.com | kavya1234 | Kavya Iyer |
| arjun.patel@example.com | arjun1234 | Arjun Patel |
| divya.joshi@example.com | divya1234 | Divya Joshi |

Log in as one, log out, log in as another — each shows completely different data. Or click **Register** to create a brand-new account, which starts at ₹0 with no transactions.

## Folder Structure

```
src/
  assets/          static images
  components/
    common/        Button, Loader, ConfirmDialog, ProtectedRoute
    dashboard/      StatCard, BudgetCard, CategoryPieChart, TrendChart
    expense/        ExpenseForm (income/expense toggle), ExpenseItem, ExpenseFilters
  context/          ExpenseContext.jsx (transactions + budgets, scoped per user), AuthContext.jsx (login/register/session)
  hooks/            useExpenseStats.js (income/expense/balance/savings + chart data)
  layouts/          MainLayout.jsx, Sidebar.jsx
  pages/            Login, Register, Dashboard, Expenses, AddExpense, EditExpense, Reports, Settings, NotFound
  services/         api.js (axios instance + transaction/budget/user CRUD calls)
  styles/           global.css, variables.css
  utils/            formatters.js (currency/date formatting)
  App.jsx           route definitions (public: /login, /register — protected: everything else)
  main.jsx          entry point (imports Bootstrap CSS + global.css)
.env.example        VITE_API_URL — points the app at the Express API
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` (defaults to `http://localhost:5000`, matching the server's default port):
   ```bash
   cp .env.example .env
   ```

3. Make sure the API server is running first — see `../server/README.md` (in short: `cd ../server && npm install && npm run seed && npm run dev`).

4. Start the React dev server — runs on **http://localhost:5173**:
   ```bash
   npm run dev
   ```

5. Open http://localhost:5173 in your browser. You'll be redirected to `/login`. Use any of the [demo logins](#demo-logins) above, or click **Register** to create a new account.

## Build for Production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder anywhere that serves static files (Netlify, Vercel, etc.), and set `VITE_API_URL` at build time to your deployed Express API's URL.

## Tech Stack

- React 19 + Vite
- React Router v7
- Axios
- Recharts
- Node.js + Express + MongoDB Atlas (Mongoose) — see `../server`
- Bootstrap 5 + custom CSS variables (gradient stat cards, gradient sidebar/auth styling)
