
import { useExpenses } from "../context/ExpenseContext";

function BudgetAlert() {
  const { totalSpent, budget } = useExpenses();

  if (totalSpent <= budget * 0.8) {
    return null;
  }

  const isOverBudget = totalSpent > budget;

  return (
    <div
      className={`p-4 rounded-xl border ${
        isOverBudget
          ? "bg-red-100 border-red-300 text-red-800"
          : "bg-yellow-100 border-yellow-300 text-yellow-800"
      }`}
    >
      <h3 className="font-bold">
        {isOverBudget ? "Budget Exceeded!" : "Budget Warning!"}
      </h3>

      <p className="text-sm mt-1">
        {isOverBudget
          ? "You have exceeded your monthly budget."
          : "You have used more than 80% of your monthly budget. Be careful with your spending!"}
      </p>
    </div>
  );
}

export default BudgetAlert;
