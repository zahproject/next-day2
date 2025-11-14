import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center">
      <h1 className="text-5xl font-bold text-pink-600 mb-4">404</h1>
      <p className="text-gray-600 mb-6 text-lg">Oops! Page not found.</p>
      <Link
        href="/"
        className="bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition"
      >
        Back to Home
      </Link>
    </div>
  );
}