import { Link } from "react-router-dom";
import { useExpenseContext } from "../context/ExpenseContext";
import { useExpenseStats } from "../hooks/useExpenseStats";
import StatCard from "../components/dashboard/StatCard";
import BudgetCard from "../components/dashboard/BudgetCard";
import CategoryPieChart from "../components/dashboard/CategoryPieChart";
import TrendChart from "../components/dashboard/TrendChart";
import Loader from "../components/common/Loader";
import { useAuth } from "../context/AuthContext";
import { formatCurrency, formatDate } from "../utils/formatters";

export default function Dashboard() {
  const { user } = useAuth();
  const { transactions, loading, error } = useExpenseContext();
  const stats = useExpenseStats(transactions);

  if (loading) return <Loader label="Loading dashboard..." />;
  if (error) return <p>Error: {error}. Is JSON Server running on port 5000?</p>;

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  return (
    <div>
      <div className="page-header">
        <h1>Welcome back, {user?.name?.split(" ")[0] || "there"} 👋</h1>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Current Balance" value={formatCurrency(stats.balance)} icon="💰" accent="primary" />
        <StatCard label="Total Income" value={formatCurrency(stats.totalIncome)} icon="📈" accent="success" />
        <StatCard label="Total Expense" value={formatCurrency(stats.totalExpense)} icon="📉" accent="danger" />
        <StatCard label="Total Savings" value={formatCurrency(stats.savings)} icon="🏦" accent="warning" />
      </div>

      <BudgetCard />

      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>Income vs Expense</h3>
          <TrendChart data={stats.trendData} />
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>Expense by Category</h3>
          <CategoryPieChart data={stats.categoryData} />
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 className="mb-0">Recent Transactions</h3>
          <Link to="/app/expenses" className="btn btn-sm btn-outline-primary">
            View All
          </Link>
        </div>

        {recentTransactions.length === 0 ? (
          <p className="text-muted mb-0">No transactions logged yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr className="text-muted small">
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th className="text-end">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td className="fw-semibold">{transaction.title}</td>
                    <td>
                      <span className="badge bg-light text-dark border">{transaction.category}</span>
                    </td>
                    <td className="text-muted">{formatDate(transaction.date)}</td>
                    <td
                      className="text-end fw-semibold"
                      style={{ color: transaction.type === "income" ? "#16a34a" : "#dc2626" }}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
