import { useNavigate } from "react-router-dom";
import { useExpenseContext } from "../context/ExpenseContext";
import ExpenseForm from "../components/expense/ExpenseForm";

export default function AddExpense() {
  const { addTransaction } = useExpenseContext();
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await addTransaction(data);
    navigate("/app/expenses");
  };

  return (
    <div>
      <div className="page-header">
        <h1>Add Transaction</h1>
      </div>
      <ExpenseForm onSubmit={handleSubmit} submitLabel="Add Transaction" />
    </div>
  );
}
