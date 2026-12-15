import { useState } from "react";
import { useExpenseContext } from "../../context/ExpenseContext";
import { formatCurrency } from "../../utils/formatters";

// Shows this month's budget vs. spend for the logged-in user, with an
// inline editor to set/update the budget and a warning once spend
// crosses the limit.
export default function BudgetCard() {
  const { currentBudget, currentMonthSpent, currentMonthKey, setMonthlyBudget } =
    useExpenseContext();
  const [editing, setEditing] = useState(false);
  const [amount, setAmount] = useState(currentBudget?.amount || "");
  const [saving, setSaving] = useState(false);

  const budgetAmount = currentBudget?.amount || 0;
  const remaining = budgetAmount - currentMonthSpent;
  const percentUsed = budgetAmount > 0 ? Math.min((currentMonthSpent / budgetAmount) * 100, 100) : 0;
  const exceeded = budgetAmount > 0 && currentMonthSpent > budgetAmount;

  const monthLabel = new Date(`${currentMonthKey}-01`).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;
    setSaving(true);
    await setMonthlyBudget(currentMonthKey, Number(amount));
    setSaving(false);
    setEditing(false);
  };

  return (
    <div className="card border-0 shadow-sm" style={{ marginBottom: 24 }}>
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 className="mb-0">Monthly Budget · {monthLabel}</h3>
          {!editing && (
            <button className="btn btn-sm btn-outline-primary" onClick={() => setEditing(true)}>
              {currentBudget ? "Edit Budget" : "Set Budget"}
            </button>
          )}
        </div>

        {editing ? (
          <form className="d-flex gap-2 align-items-end flex-wrap" onSubmit={handleSave}>
            <div>
              <label className="form-label small text-muted mb-1">Budget amount (₹)</label>
              <input
                type="number"
                className="form-control"
                min="0"
                step="100"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 30000"
                autoFocus
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                setAmount(currentBudget?.amount || "");
                setEditing(false);
              }}
            >
              Cancel
            </button>
          </form>
        ) : !currentBudget ? (
          <p className="text-muted mb-0">
            No budget set for this month yet. Set one to track your spending against a limit.
          </p>
        ) : (
          <>
            <div className="row gy-3 mb-3">
              <div className="col-4">
                <div className="text-muted small">Budget</div>
                <div className="fw-semibold">{formatCurrency(budgetAmount)}</div>
              </div>
              <div className="col-4">
                <div className="text-muted small">Spent</div>
                <div className="fw-semibold">{formatCurrency(currentMonthSpent)}</div>
              </div>
              <div className="col-4">
                <div className="text-muted small">Remaining</div>
                <div className={`fw-semibold ${remaining < 0 ? "text-danger" : ""}`}>
                  {formatCurrency(Math.abs(remaining))}
                  {remaining < 0 ? " over" : ""}
                </div>
              </div>
            </div>

            <div className="progress" style={{ height: 8 }}>
              <div
                className={`progress-bar ${exceeded ? "bg-danger" : "bg-primary"}`}
                role="progressbar"
                style={{ width: `${percentUsed}%` }}
                aria-valuenow={percentUsed}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>

            {exceeded && (
              <div className="alert alert-danger mt-3 mb-0 py-2" role="alert">
                Warning! You have exceeded your monthly budget.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
