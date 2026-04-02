import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white p-6 shadow-soft">

      <h2 className="text-xl font-bold mb-8">🧠 COVID AI</h2>

      <nav className="space-y-4">

        <Link to="/" className="block hover:text-primary">
          📊 Predictor
        </Link>

        <Link to="/trends" className="block hover:text-primary">
          📈 Trends
        </Link>

        <Link to="/insights" className="block hover:text-primary">
          🧠 Insights
        </Link>

        <Link to="/docs" className="block hover:text-primary">
          📘 Docs
        </Link>

      </nav>
    </div>
  );
}