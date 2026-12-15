import { createContext, useContext, useReducer, useEffect, useCallback } from "react";
import * as api from "../services/api";
import { useAuth } from "./AuthContext";
import { getMonthKey } from "../utils/formatters";

const ExpenseContext = createContext(null);

const initialState = {
  transactions: [],
  categories: [],
  budgets: [],
  loading: true,
  error: null,
};

function expenseReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        transactions: action.payload.transactions,
        categories: action.payload.categories,
        budgets: action.payload.budgets,
      };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "RESET":
      return { ...initialState, loading: false };
    case "ADD_TX":
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case "UPDATE_TX":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case "DELETE_TX":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case "SET_BUDGET": {
      const exists = state.budgets.some((b) => b.id === action.payload.id);
      return {
        ...state,
        budgets: exists
          ? state.budgets.map((b) => (b.id === action.payload.id ? action.payload : b))
          : [...state.budgets, action.payload],
      };
    }
    default:
      return state;
  }
}

// Every transaction and budget in this context is scoped to the currently
// logged-in user (via userId), so switching accounts always shows that
// account's own data only — never another user's transactions. When an
// already-registered user logs in, their previously saved income/expense
// history, budget, and reports load automatically. A brand-new user starts
// with an empty list until they add their own transactions.
export function ExpenseProvider({ children }) {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  const fetchAll = useCallback(async () => {
    if (!user) {
      dispatch({ type: "RESET" });
      return;
    }
    dispatch({ type: "FETCH_START" });
    try {
      const [txRes, categoriesRes, budgetsRes] = await Promise.all([
        api.getTransactions(),
        api.getCategories(),
        api.getBudgets(),
      ]);
      // Filter client-side (see the note in services/api.js for why we don't
      // rely on the server's ?userId= query filter here).
      const myTransactions = txRes.data.filter(
        (t) => String(t.userId) === String(user.id)
      );
      const myBudgets = budgetsRes.data.filter(
        (b) => String(b.userId) === String(user.id)
      );
      dispatch({
        type: "FETCH_SUCCESS",
        payload: {
          transactions: myTransactions,
          categories: categoriesRes.data,
          budgets: myBudgets,
        },
      });
    } catch (err) {
      dispatch({ type: "FETCH_ERROR", payload: err.message });
    }
  }, [user]);

  // Re-fetch whenever the logged-in user changes (login, logout, switch account)
  // so data from a previous session never lingers on screen.
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const addTransaction = async (data) => {
    const res = await api.createTransaction({ ...data, userId: user.id });
    dispatch({ type: "ADD_TX", payload: res.data });
  };

  const editTransaction = async (id, data) => {
    const res = await api.updateTransaction(id, { ...data, userId: user.id });
    dispatch({ type: "UPDATE_TX", payload: res.data });
  };

  const removeTransaction = async (id) => {
    await api.deleteTransaction(id);
    dispatch({ type: "DELETE_TX", payload: id });
  };

  // Creates or updates the budget for a given month (upsert), scoped to
  // the current user, and reflects it immediately in state.
  const setMonthlyBudget = async (month, amount) => {
    const existing = state.budgets.find((b) => b.month === month);
    if (existing) {
      const res = await api.updateBudget(existing.id, { ...existing, amount });
      dispatch({ type: "SET_BUDGET", payload: res.data });
    } else {
      const res = await api.createBudget({ userId: user.id, month, amount });
      dispatch({ type: "SET_BUDGET", payload: res.data });
    }
  };

  const getBudgetForMonth = (month) =>
    state.budgets.find((b) => b.month === month) || null;

  const currentMonthKey = getMonthKey(new Date().toISOString());
  const currentBudget = getBudgetForMonth(currentMonthKey);
  const currentMonthExpense = state.transactions
    .filter((t) => t.type === "expense" && getMonthKey(t.date) === currentMonthKey)
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const value = {
    ...state,
    // Backward-compatible alias: expense-only view of transactions.
    expenses: state.transactions.filter((t) => t.type === "expense"),
    incomes: state.transactions.filter((t) => t.type === "income"),
    addTransaction,
    editTransaction,
    removeTransaction,
    refetch: fetchAll,
    setMonthlyBudget,
    getBudgetForMonth,
    currentMonthKey,
    currentBudget,
    currentMonthSpent: currentMonthExpense,
  };

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
}

// Custom hook to consume the context safely
export function useExpenseContext() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error("useExpenseContext must be used within an ExpenseProvider");
  }
  return ctx;
}
