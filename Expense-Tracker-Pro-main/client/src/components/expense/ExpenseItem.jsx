import { Link } from "react-router-dom";
import { formatCurrency, formatDate } from "../../utils/formatters";
import "./ExpenseItem.css";

export default function ExpenseItem({ expense, onDeleteClick }) {
  const isIncome = expense.type === "income";
  return (
    <tr className="expense-row">
      <td>
        <span className={`type-pill ${isIncome ? "type-income" : "type-expense"}`}>
          {isIncome ? "Income" : "Expense"}
        </span>
      </td>
      <td>
        <div className="expense-title">{expense.title}</div>
        {expense.notes && <div className="expense-notes">{expense.notes}</div>}
      </td>
      <td>
        <span className="category-badge">{expense.category}</span>
      </td>
      <td>{expense.paymentMethod}</td>
      <td>{formatDate(expense.date)}</td>
      <td className={`expense-amount ${isIncome ? "amount-income" : "amount-expense"}`}>
        {isIncome ? "+" : "-"}{formatCurrency(expense.amount)}
      </td>
      <td className="expense-actions">
        <Link to={`/app/edit/${expense.id}`} className="action-link">
          Edit
        </Link>
        <button className="action-link danger" onClick={() => onDeleteClick(expense)}>
          Delete
        </button>
      </td>
    </tr>
  );
}
