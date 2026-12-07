
import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-6xl font-bold text-indigo-600">404</h1>

      <p className="text-gray-600 mt-3">
        Oops! Page not found.
      </p>

      <Link
        to="/"
        className="mt-5 px-4 py-2 rounded-lg bg-indigo-600 text-white"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}

export default NotFoundPage;
