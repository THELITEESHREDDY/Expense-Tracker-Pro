import { useNavigate, useParams } from "react-router-dom";
import { useExpenseContext } from "../context/ExpenseContext";
import ExpenseForm from "../components/expense/ExpenseForm";
import Loader from "../components/common/Loader";

export default function EditExpense() {
  const { id } = useParams();
  const { transactions, editTransaction, loading } = useExpenseContext();
  const navigate = useNavigate();

  const transaction = transactions.find((t) => t.id === id);

  const handleSubmit = async (data) => {
    await editTransaction(id, data);
    navigate("/app/expenses");
  };

  if (loading) return <Loader label="Loading transaction..." />;
  if (!transaction) return <p>Transaction not found.</p>;

  return (
    <div>
      <div className="page-header">
        <h1>Edit Transaction</h1>
      </div>
      <ExpenseForm initialData={transaction} onSubmit={handleSubmit} submitLabel="Update Transaction" />
    </div>
  );
}
