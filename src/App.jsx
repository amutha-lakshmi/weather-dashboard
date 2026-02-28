import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CityDetails from "./pages/CityDetails";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <h2>🌤 Weather Analytics Dashboard</h2>
      </div>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/city/:name" element={<CityDetails />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;