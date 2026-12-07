
import { NavLink } from "react-router";
import { useExpenses } from "../context/ExpenseContext";

function Navbar() {
  const { remaining } = useExpenses();

  const linkStyle = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium ${
      isActive
        ? "bg-indigo-100 text-indigo-700"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-indigo-600">
          SpendWise
        </h1>

        <div className="flex items-center gap-3">
          <NavLink to="/" className={linkStyle}>
            Dashboard
          </NavLink>

          <NavLink to="/analytics" className={linkStyle}>
            Analytics
          </NavLink>
        </div>

        <div className="text-sm font-semibold text-emerald-600">
          Remaining: ₹{remaining}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
