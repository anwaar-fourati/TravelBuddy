import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
// 👇 AJOUT de l'icône "Map"
import { Home, User, Plane, Cloud, LogOut, Heart, Map, MapPin, DollarSign } from "lucide-react"; 
import "../styles/sidebar.css";  

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <Logo width={40} height={40} />
      </div>

      <ul className="sidebar-menu">
        <li>
          <Link to="/" className="menu-item">
            <Home size={20} />
            <span>Accueil</span>
          </Link>
        </li>

        <li className={`menu-item ${activeTab === "profile" ? "active" : ""}`} onClick={() => setActiveTab("profile")}>
          <User size={20} />
          <span>Mon Profil</span>
        </li>

        <li className={`menu-item ${activeTab === "flights" ? "active" : ""}`} onClick={() => setActiveTab("flights")}>
          <Plane size={20} />
          <span>Recherche Vols</span>
        </li>

        {/* Onglet Live Map */}
        <li className={`menu-item ${activeTab === "livemap" ? "active" : ""}`} onClick={() => setActiveTab("livemap")}>
          <Map size={20} />
          <span>Live Map</span>
        </li>

        <li className={`menu-item ${activeTab === "favoriteFlights" ? "active" : ""}`} onClick={() => setActiveTab("favoriteFlights")}>
          <Heart size={20} />
          <span>Vols Favoris</span>
        </li>

        <li className={`menu-item ${activeTab === "favoritePlaces" ? "active" : ""}`} onClick={() => setActiveTab("favoritePlaces")}>
          <MapPin size={20} />
          <span>Lieux Favoris</span>
        </li>

        <li className={`menu-item ${activeTab === "weather" ? "active" : ""}`} onClick={() => setActiveTab("weather")}>
          <Cloud size={20} />
          <span>Météo</span>
        </li>
        <li
          className={`menu-item ${activeTab === "places" ? "active" : ""}`}
          onClick={() => setActiveTab("places")}
        >
          <MapPin size={20} />
          <span>Recherche Lieux</span>
        </li>
        {/* Onglet Convertisseur de Devises */}
        <li
          className={`menu-item ${activeTab === "convert" ? "active" : ""}`}
          onClick={() => setActiveTab("convert")}
        >
          <DollarSign size={20} />
          <span>Convertisseur</span>
        </li>
      </ul>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;