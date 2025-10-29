import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">SmartFuture</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-200 transition">Home</Link>
        <Link to="/advisor" className="hover:text-gray-200 transition">Academic Advisorr</Link>
      </div>
    </nav>
  );
}
