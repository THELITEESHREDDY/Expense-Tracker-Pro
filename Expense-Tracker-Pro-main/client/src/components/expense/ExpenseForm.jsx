import { useState } from "react";
import Button from "../common/Button";
import "./ExpenseForm.css";

export const INCOME_CATEGORIES = ["Salary", "Freelancing", "Investment"];
export const EXPENSE_CATEGORIES = [
  "Food", "Shopping", "Grocery", "Travel", "Bills", "Rent",
  "Entertainment", "EMI", "Investment", "Healthcare", "Fuel", "Education",
];
const PAYMENT_METHODS = ["UPI", "Card", "Cash", "Net Banking"];

const emptyTransaction = {
  type: "expense",
  title: "",
  amount: "",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
  notes: "",
  paymentMethod: "UPI",
};

// Controlled form reused by both the Add and Edit pages, for both
// income and expense transactions. `initialData` is passed in edit
// mode; otherwise it starts blank as an expense.
export default function ExpenseForm({ initialData, onSubmit, submitLabel = "Save Transaction" }) {
  const [form, setForm] = useState(initialData || emptyTransaction);
  const [errors, setErrors] = useState({});

  const categoryOptions = form.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      // Reset category to a valid one whenever the type switches, so we
      // never submit an expense-only category tagged as income (or vice versa).
      if (name === "type") {
        const options = value === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
        next.category = options[0];
      }
      return next;
    });
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.amount || Number(form.amount) <= 0) errs.amount = "Enter a valid amount";
    if (!form.date) errs.date = "Date is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSubmit({ ...form, amount: Number(form.amount) });
  };

  return (
    <form className="expense-form card" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Type
          <div className="type-toggle">
            <button
              type="button"
              className={`type-toggle-btn ${form.type === "expense" ? "active expense" : ""}`}
              onClick={() => handleChange({ target: { name: "type", value: "expense" } })}
            >
              Expense
            </button>
            <button
              type="button"
              className={`type-toggle-btn ${form.type === "income" ? "active income" : ""}`}
              onClick={() => handleChange({ target: { name: "type", value: "income" } })}
            >
              Income
            </button>
          </div>
        </label>
      </div>

      <div className="form-row">
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Grocery Shopping" />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </label>

        <label>
          Amount (₹)
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
            min="0"
            step="0.01"
          />
          {errors.amount && <span className="field-error">{errors.amount}</span>}
        </label>
      </div>

      <div className="form-row">
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {categoryOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label>
          Payment Method
          <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
            {PAYMENT_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-row">
        <label>
          Date
          <input type="date" name="date" value={form.date} onChange={handleChange} />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </label>
      </div>

      <label>
        Notes (optional)
        <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} />
      </label>

      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
