import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useExpenseContext } from "../context/ExpenseContext";
import ExpenseFilters from "../components/expense/ExpenseFilters";
import ExpenseItem from "../components/expense/ExpenseItem";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";

const initialFilters = { search: "", type: "All", category: "All", sortBy: "date-desc" };

export default function Expenses() {
  const { transactions, loading, error, removeTransaction } = useExpenseContext();
  const [filters, setFilters] = useState(initialFilters);
  const [toDelete, setToDelete] = useState(null);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q));
    }

    if (filters.type !== "All") {
      result = result.filter((t) => t.type === filters.type);
    }

    if (filters.category !== "All") {
      result = result.filter((t) => t.category === filters.category);
    }

    const [field, dir] = filters.sortBy.split("-");
    result.sort((a, b) => {
      const valA = field === "amount" ? Number(a.amount) : new Date(a.date);
      const valB = field === "amount" ? Number(b.amount) : new Date(b.date);
      return dir === "asc" ? valA - valB : valB - valA;
    });

    return result;
  }, [transactions, filters]);

  const handleDeleteConfirm = async () => {
    await removeTransaction(toDelete.id);
    setToDelete(null);
  };

  if (loading) return <Loader label="Loading transactions..." />;
  if (error) return <p>Error: {error}. Is JSON Server running on port 5000?</p>;

  return (
    <div>
      <div className="page-header">
        <h1>Transactions</h1>
        <Link to="/app/add">
          <Button>+ Add Transaction</Button>
        </Link>
      </div>

      <ExpenseFilters filters={filters} onChange={setFilters} />

      <div className="card" style={{ padding: 0, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
              <th style={{ padding: "14px 10px" }}>Type</th>
              <th style={{ padding: "14px 10px" }}>Title</th>
              <th style={{ padding: "14px 10px" }}>Category</th>
              <th style={{ padding: "14px 10px" }}>Payment</th>
              <th style={{ padding: "14px 10px" }}>Date</th>
              <th style={{ padding: "14px 10px" }}>Amount</th>
              <th style={{ padding: "14px 10px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => (
              <ExpenseItem key={transaction.id} expense={transaction} onDeleteClick={setToDelete} />
            ))}
          </tbody>
        </table>
        {filteredTransactions.length === 0 && (
          <p style={{ padding: 24, color: "var(--color-text-muted)" }}>No transactions match your filters.</p>
        )}
      </div>

      <ConfirmDialog
        open={!!toDelete}
        title="Delete transaction?"
        message={`This will permanently remove "${toDelete?.title}".`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
