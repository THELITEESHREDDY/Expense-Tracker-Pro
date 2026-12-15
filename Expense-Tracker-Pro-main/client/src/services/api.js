import axios from "axios";

// Central axios instance pointing to our Express + MongoDB Atlas backend.
// Base URL comes from an environment variable (see .env.example), falling
// back to the local dev server default.
export const api = axios.create({
baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "" : "http://localhost:5051"),  headers: {
    "Content-Type": "application/json",
  },
});

// ---- Transaction CRUD (income + expense) ----
// NOTE: the API returns the full collection (no server-side ?userId= filter)
// and filtering is done on the client in ExpenseContext, exactly as it was
// with the original json-server mock backend. This keeps the "each account
// only sees its own data" behavior identical.

export const getTransactions = () => api.get("/transactions");

export const getTransactionById = (id) => api.get(`/transactions/${id}`);

export const createTransaction = (transaction) => api.post("/transactions", transaction);

export const updateTransaction = (id, transaction) =>
  api.put(`/transactions/${id}`, transaction);

export const deleteTransaction = (id) => api.delete(`/transactions/${id}`);

// ---- Categories ----

export const getCategories = () => api.get("/categories");

// ---- Budgets ----
// One budget document per user per month (e.g. userId=1 & month=2026-07).
// Same client-side-filter workaround as transactions above.

export const getBudgets = () => api.get("/budgets");

export const createBudget = (budget) => api.post("/budgets", budget);

export const updateBudget = (id, budget) => api.put(`/budgets/${id}`, budget);

// ---- Users / Auth ----

export const getUsers = () => api.get("/users");

export const getUserByEmail = (email) =>
  api.get(`/users?email=${encodeURIComponent(email)}`);

export const createUser = (user) => api.post("/users", user);

export const updateUser = (id, user) => api.put(`/users/${id}`, user);
