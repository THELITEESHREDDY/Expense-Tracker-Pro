import { useMemo } from "react";
import { getMonthKey } from "../utils/formatters";

// Derives dashboard-ready statistics from the full list of the logged-in
// user's transactions (both income and expense). Kept as a separate hook
// so components stay lean and this logic is unit-testable.
export function useExpenseStats(transactions) {
  return useMemo(() => {
    const incomeTx = transactions.filter((t) => t.type === "income");
    const expenseTx = transactions.filter((t) => t.type === "expense");

    const totalIncome = incomeTx.reduce((sum, t) => sum + Number(t.amount), 0);
    const totalExpense = expenseTx.reduce((sum, t) => sum + Number(t.amount), 0);
    const balance = totalIncome - totalExpense;
    const savings = balance > 0 ? balance : 0;

    const byCategory = expenseTx.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

    const categoryData = Object.entries(byCategory)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const currentMonthKey = getMonthKey(new Date().toISOString());
    const thisMonthExpense = expenseTx
      .filter((t) => getMonthKey(t.date) === currentMonthKey)
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const thisMonthIncome = incomeTx
      .filter((t) => getMonthKey(t.date) === currentMonthKey)
      .reduce((sum, t) => sum + Number(t.amount), 0);

    // Income vs expense per month, for the trend / bar chart.
    const monthMap = {};
    transactions.forEach((t) => {
      const key = getMonthKey(t.date);
      if (!monthMap[key]) monthMap[key] = { month: key, income: 0, expense: 0 };
      if (t.type === "income") monthMap[key].income += Number(t.amount);
      else monthMap[key].expense += Number(t.amount);
    });
    const trendData = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));

    return {
      totalIncome,
      totalExpense,
      balance,
      savings,
      count: transactions.length,
      expenseCount: expenseTx.length,
      average: expenseTx.length ? totalExpense / expenseTx.length : 0,
      thisMonthTotal: thisMonthExpense,
      thisMonthIncome,
      thisMonthExpense,
      categoryData,
      trendData,
    };
  }, [transactions]);
}
