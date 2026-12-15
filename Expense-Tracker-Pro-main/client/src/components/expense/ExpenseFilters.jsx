import "./ExpenseFilters.css";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "./ExpenseForm";

const ALL_CATEGORIES = ["All", ...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES.filter((c) => !INCOME_CATEGORIES.includes(c))];

export default function ExpenseFilters({ filters, onChange }) {
  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="expense-filters card">
      <input
        type="text"
        name="search"
        placeholder="Search transactions..."
        value={filters.search}
        onChange={handleChange}
      />
      <select name="type" value={filters.type} onChange={handleChange}>
        <option value="All">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select name="category" value={filters.category} onChange={handleChange}>
        {ALL_CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="amount-desc">Amount: High to Low</option>
        <option value="amount-asc">Amount: Low to High</option>
      </select>
    </div>
  );
}
