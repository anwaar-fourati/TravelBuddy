import { BrowserRouter, Routes, Route } from "react-router-dom";
import FlightDashboard from "./pages/FlightDashboard";
import LiveMap from "./pages/LiveMap";
import ClientDashboard from "./pages/ClientDashboard"; 
import PlaceSearchPage from "./pages/PlaceSearch";
import CurrencyConverter from "./pages/CurrencyConverter";
// On importe la nouvelle page d'authentification
import AuthPage from "./pages/authPage";
import Home from "./pages/Home";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<ClientDashboard />} />
        <Route path="/FlightDashboard" element={<FlightDashboard />} />
        <Route path="/map" element={<LiveMap />} />
        {/* Page de recherche de lieux */}
        <Route path="/places" element={<PlaceSearchPage />} />
        {/* Page de conversion de devises */}
        <Route path="/convert" element={<CurrencyConverter />} />
        {/* On utilise AuthPage pour l'URL /signup ET /login si tu veux */}
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
