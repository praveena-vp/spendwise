
import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ExpenseForm from "../components/ExpenseForm";
import Badge from "../components/Badge";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import BudgetAlert from "../components/BudgetAlert";
import SearchBar from "../components/SearchBar";

function DashboardPage() {
  const {
    expenses,
    totalSpent,
    budget,
    setBudget,
    remaining,
    deleteExpense,
  } = useExpenses();

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [budgetInput, setBudgetInput] = useState(String(budget));
  const [budgetError, setBudgetError] = useState("");

  const categories = ["All", "Food", "Travel", "Books", "Other"];

  const filteredExpenses = expenses.filter((expense) => {
    const matchesCategory =
      filter === "All" || expense.category === filter;

    const matchesSearch = expense.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleBudgetUpdate = (e) => {
    e.preventDefault();

    const newBudget = Number(budgetInput);

    if (!newBudget || newBudget <= 0) {
      setBudgetError("Enter a valid budget greater than zero.");
      return;
    }

    setBudget(newBudget);
    setBudgetError("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Track and manage your expenses.
          </p>
        </div>

        <BudgetAlert />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Spent" value={`₹${totalSpent}`} color="text-indigo-600" />
          <StatCard title="Monthly Budget" value={`₹${budget}`} />
          <StatCard title="Remaining Budget" value={`₹${remaining}`} color={remaining < 0 ? "text-red-600" : "text-emerald-600"} />
          <StatCard title="Total Transactions" value={expenses.length} color="text-purple-600" />
        </div>

        {/* Editable Budget */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Update Monthly Budget
          </h3>

          <form onSubmit={handleBudgetUpdate} className="flex flex-wrap gap-3">
            <input
              type="number"
              min="1"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              placeholder="Enter monthly budget"
              className="flex-1 min-w-0 px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <Button type="submit">Update Budget</Button>
          </form>

          {budgetError && (
            <p className="text-red-600 text-sm mt-2">{budgetError}</p>
          )}
        </section>

        {/* Add Expense */}
        <section className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">
            Add New Expense
          </h3>
          <ExpenseForm />
        </section>

        {/* Recent Expenses */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Recent Expenses
          </h3>

          {/* Search Bar */}
          <SearchBar value={search} onChange={setSearch} />

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "primary" : "secondary"}
                onClick={() => setFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {filteredExpenses.length === 0 ? (
            <EmptyState
              title="No expenses found"
              message="Try another search or category."
            />
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100">
              {filteredExpenses.map((expense) => (
                <div
                  key={expense.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {expense.title}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge label={expense.category} />
                      <span className="text-xs text-gray-500">
                        {expense.date}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <p className="font-bold text-gray-900">
                      ₹{expense.amount}
                    </p>
                    <Button
                      variant="danger"
                      onClick={() => deleteExpense(expense.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default DashboardPage;
