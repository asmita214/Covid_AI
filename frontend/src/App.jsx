import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Trends from "./pages/Trends";
import Insights from "./pages/Insights";
import Docs from "./pages/Docs";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/trends" element={<Trends />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/docs" element={<Docs />} />
      </Routes>
    </Router>
  );
}