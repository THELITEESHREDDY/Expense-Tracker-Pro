import { useMemo, useState } from "react";
import { useExpenseContext } from "../context/ExpenseContext";
import { useExpenseStats } from "../hooks/useExpenseStats";
import CategoryPieChart from "../components/dashboard/CategoryPieChart";
import TrendChart from "../components/dashboard/TrendChart";
import Loader from "../components/common/Loader";
import { formatCurrency, getMonthKey } from "../utils/formatters";

export default function Reports() {
  const { transactions, loading, error } = useExpenseContext();
  const stats = useExpenseStats(transactions);
  const [view, setView] = useState("monthly"); // "monthly" | "yearly"

  const availableMonths = useMemo(
    () => Array.from(new Set(transactions.map((t) => getMonthKey(t.date)))).sort().reverse(),
    [transactions]
  );
  const [selectedMonth, setSelectedMonth] = useState(availableMonths[0] || getMonthKey(new Date().toISOString()));

  const monthTx = transactions.filter((t) => getMonthKey(t.date) === selectedMonth);
  const monthStats = useExpenseStats(monthTx);

  if (loading) return <Loader label="Crunching numbers..." />;
  if (error) return <p>Error: {error}</p>;

  const topCategory = stats.categoryData[0];

  return (
    <div>
      <div className="page-header">
        <h1>Reports</h1>
        <div className="btn-group" role="group">
          <button
            className={`btn btn-sm ${view === "monthly" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setView("monthly")}
          >
            Monthly
          </button>
          <button
            className={`btn btn-sm ${view === "yearly" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setView("yearly")}
          >
            Yearly
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 8 }}>Summary</h3>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
          You've earned {formatCurrency(stats.totalIncome)} and spent {formatCurrency(stats.totalExpense)} in total
          across {stats.count} transactions, leaving a balance of {formatCurrency(stats.balance)}.{" "}
          {topCategory &&
            `Your highest spending category is ${topCategory.name} at ${formatCurrency(topCategory.value)}.`}
        </p>
      </div>

      {view === "monthly" ? (
        <>
          <div className="card" style={{ marginBottom: 24 }}>
            <label className="form-label small text-muted mb-1">Select Month</label>
            <select
              className="form-select"
              style={{ maxWidth: 260 }}
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {new Date(`${m}-01`).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-4" style={{ marginBottom: 24 }}>
            <div className="card">
              <p className="text-muted small mb-1">Monthly Income</p>
              <p className="fw-bold fs-5 mb-0" style={{ color: "#16a34a" }}>
                {formatCurrency(monthStats.totalIncome)}
              </p>
            </div>
            <div className="card">
              <p className="text-muted small mb-1">Monthly Expense</p>
              <p className="fw-bold fs-5 mb-0" style={{ color: "#dc2626" }}>
                {formatCurrency(monthStats.totalExpense)}
              </p>
            </div>
            <div className="card">
              <p className="text-muted small mb-1">Remaining Balance</p>
              <p className="fw-bold fs-5 mb-0">{formatCurrency(monthStats.balance)}</p>
            </div>
            <div className="card">
              <p className="text-muted small mb-1">Transactions</p>
              <p className="fw-bold fs-5 mb-0">{monthTx.length}</p>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>Monthly Expense Chart</h3>
              <TrendChart data={monthStats.trendData} />
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>Category Breakdown</h3>
              <CategoryPieChart data={monthStats.categoryData} />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-4" style={{ marginBottom: 24 }}>
            <div className="card">
              <p className="text-muted small mb-1">Total Yearly Income</p>
              <p className="fw-bold fs-5 mb-0" style={{ color: "#16a34a" }}>
                {formatCurrency(stats.totalIncome)}
              </p>
            </div>
            <div className="card">
              <p className="text-muted small mb-1">Total Yearly Expense</p>
              <p className="fw-bold fs-5 mb-0" style={{ color: "#dc2626" }}>
                {formatCurrency(stats.totalExpense)}
              </p>
            </div>
            <div className="card">
              <p className="text-muted small mb-1">Yearly Savings</p>
              <p className="fw-bold fs-5 mb-0">{formatCurrency(stats.savings)}</p>
            </div>
            <div className="card">
              <p className="text-muted small mb-1">Total Transactions</p>
              <p className="fw-bold fs-5 mb-0">{stats.count}</p>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>Monthly Income vs Expense Comparison</h3>
              <TrendChart data={stats.trendData} />
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>Category Breakdown</h3>
              <CategoryPieChart data={stats.categoryData} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
