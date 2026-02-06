import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { LayoutDashboard } from "lucide-react"; // On ajoute une icône sympa
import "../styles/home.css";

const Navbar = () => {
  // 1. Vérifier si l'utilisateur est connecté
  // On lit le localStorage. Si 'user' existe, c'est qu'il est connecté.
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* LOGO */}
        <Link to="/" className="navbar-logo">
          <Logo width={40} height={40} />
          <span className="logo-text">
            Travel<span className="highlight">Buddy</span>
          </span>
        </Link>

        {/* LIENS DU MENU */}
        <ul className="nav-menu">
          <li className="nav-item">
            <a href="#hero" className="nav-link">
              Accueil
            </a>
          </li>
          <li className="nav-item">
            <a href="#services" className="nav-link">
              Nos Services
            </a>
          </li>
          <li className="nav-item">
            <a href="#partners" className="nav-link">
              Partenaires
            </a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </li>
        </ul>

        {/* 2. BOUTONS D'ACTION (CONDITIONNELS) */}
        <div className="nav-buttons">
          {user ? (
            /* --- CAS 1 : UTILISATEUR CONNECTÉ --- */
            <Link to="/dashboard" className="btn-dashboard">
              <LayoutDashboard size={18} />
              <span>Mon Dashboard</span>
            </Link>
          ) : (
            /* --- CAS 2 : VISITEUR (NON CONNECTÉ) --- */
            <>
              <Link to="/login" className="btn-signin">
                Se connecter
              </Link>
              <Link to="/signup" className="btn-signup">
                S'inscrire
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
