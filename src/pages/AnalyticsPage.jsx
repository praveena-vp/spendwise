
import { useMemo } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import Navbar from "../components/Navbar";
import { useExpenses } from "../context/ExpenseContext";

const COLORS = [
  "#4f46e5",
  "#0ea5e9",
  "#a855f7",
  "#f59e0b",
];

function AnalyticsPage() {
  const { expenses } = useExpenses();

  // Calculate total expenses for each category
  const categoryData = useMemo(() => {
    const categories = ["Food", "Travel", "Books", "Other"];

    return categories.map((category) => ({
      category,
      total: expenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0),
    }));
  }, [expenses]);

  // Remove categories with zero expenses from the Pie Chart
  const pieData = categoryData.filter(
    (item) => item.total > 0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-6xl mx-auto p-6 space-y-6">

        {/* Page Heading */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Expense Analytics
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Understand where your money is going.
          </p>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-5">
            Expenses by Category - Bar Chart
          </h3>

          <div style={{ width: "100%", height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="category" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="total"
                  fill="#4f46e5"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-5">
            Expense Distribution - Pie Chart
          </h3>

          {pieData.length === 0 ? (
            <p className="text-gray-500 text-center py-10">
              No expense data available yet.
            </p>
          ) : (
            <div style={{ width: "100%", height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="total"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    label
                  >
                    {pieData.map((item) => (
                      <Cell
                        key={item.category}
                        fill={
                          COLORS[
                            ["Food", "Travel", "Books", "Other"].indexOf(
                              item.category
                            )
                          ]
                        }
                      />
                    ))}
                  </Pie>

                  <Tooltip />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Category-wise Totals */}
        <div>
          <h3 className="text-lg font-semibold mb-3">
            Category-wise Expense Summary
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categoryData.map((item) => (
              <div
                key={item.category}
                className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm"
              >
                <p className="text-sm text-gray-500">
                  {item.category}
                </p>

                <p className="text-xl font-bold mt-1 text-gray-900">
                  ₹{item.total}
                </p>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}

export default AnalyticsPage;
