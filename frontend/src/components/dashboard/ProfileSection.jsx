import React from "react";
import { User, Mail, Calendar, MapPin, Shield, Edit3, Plane, Star, Globe } from "lucide-react";
import "../../styles/profile.css"; // Assure-toi que ce fichier existe

const ProfileSection = () => {
  // Récupération sécurisée des données
  let user = { username: "Voyageur", email: "Non connecté" };
  try {
    const stored = localStorage.getItem("user");
    if (stored) user = JSON.parse(stored);
  } catch (e) { console.error(e); }

  // Initiale pour l'avatar
  const initial = user.username ? user.username.charAt(0).toUpperCase() : "V";

  return (
    <div className="dashboard-section fade-in">
      <h2 className="section-title">Mon Espace Personnel</h2>

      <div className="profile-container">
        
        {/* --- CARTE PRINCIPALE --- */}
        <div className="profile-card">
          
          {/* Bannière Dégradée */}
          <div className="profile-banner">
            <button className="edit-btn">
              <Edit3 size={14} /> Modifier
            </button>
          </div>

          {/* Avatar & Identité */}
          <div className="profile-identity">
            <div className="avatar-circle">
              {initial}
            </div>
            <h3 className="username">{user.username}</h3>
            <span className="user-badge">TravelBuddy Explorer 🌍</span>
          </div>

          {/* Statistiques (Fictives pour le design) */}
          <div className="profile-stats">
            <div className="stat-box">
              <Plane size={20} className="stat-icon" />
              <span className="stat-value">0</span>
              <span className="stat-label">Vols</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <Globe size={20} className="stat-icon" />
              <span className="stat-value">0</span>
              <span className="stat-label">Pays</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <Star size={20} className="stat-icon" />
              <span className="stat-value">New</span>
              <span className="stat-label">Niveau</span>
            </div>
          </div>

          <div className="divider"></div>

          {/* Grille d'informations détaillées */}
          <div className="info-grid">
            
            {/* Email */}
            <div className="info-item">
              <div className="icon-wrapper blue">
                <Mail size={20} />
              </div>
              <div className="info-text">
                <span className="label">Email</span>
                <p>{user.email}</p>
              </div>
            </div>

            {/* Date d'inscription */}
            <div className="info-item">
              <div className="icon-wrapper purple">
                <Calendar size={20} />
              </div>
              <div className="info-text">
                <span className="label">Membre depuis</span>
                <p>Novembre 2024</p>
              </div>
            </div>

            {/* Localisation (Statique pour l'exemple) */}
            <div className="info-item">
              <div className="icon-wrapper green">
                <MapPin size={20} />
              </div>
              <div className="info-text">
                <span className="label">Localisation</span>
                <p>Tunisie</p>
              </div>
            </div>

            {/* Statut */}
            <div className="info-item">
              <div className="icon-wrapper orange">
                <Shield size={20} />
              </div>
              <div className="info-text">
                <span className="label">Statut du compte</span>
                <p className="verified">Vérifié</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;