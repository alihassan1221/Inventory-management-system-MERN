import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-center">
      <h1 className="text-7xl font-bold text-red-500">404</h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
        Oops! Page not found.
      </p>
      <Link
        to="/"
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Go Home
      </Link>
    </div>
  );
}
