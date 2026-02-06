import React from "react";
import Navbar from "../components/Navbar";
import "../styles/home.css";
import {
  Map,
  Calendar,
  Sun,
  ShieldCheck,
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* --- SECTION HERO (Haut de page) --- */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-text">
            <span className="pill">✈️ Le futur du voyage</span>
            <h1>
              Découvrez le monde, <br />
              nous gérons le <span className="text-pastel">reste.</span>
            </h1>
            <p>
              TravelBuddy est votre compagnon de voyage intelligent. Planifiez,
              réservez et suivez vos vols en temps réel avec une simplicité
              jamais vue.
            </p>
            <div className="hero-buttons">
              <a href="/signup" className="btn-main">
                Commencer l'aventure <ArrowRight size={20} />
              </a>
              <a href="#services" className="btn-secondary">
                En savoir plus
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
                alt="Voyageur heureux"
                className="main-img"
              />
              <div className="floating-card">
                <div className="icon-box">
                  <Map size={24} color="#89CFF0" />
                </div>
                <div>
                  <h4>Vol vers Paris</h4>
                  <p>Départ dans 2h 30min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION NOS SERVICES --- */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-header">
            <h2>Nos Services</h2>
            <p>Tout ce dont vous avez besoin pour un voyage parfait.</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="icon-bg">
                <Map size={32} />
              </div>
              <h3>Planification Intelligente</h3>
              <p>
                Créez des itinéraires sur mesure en quelques clics grâce à notre
                IA.
              </p>
            </div>
            <div className="service-card">
              <div className="icon-bg">
                <Calendar size={32} />
              </div>
              <h3>Suivi de Vols</h3>
              <p>
                Suivez vos avions en temps réel sur une carte interactive live.
              </p>
            </div>
            <div className="service-card">
              <div className="icon-bg">
                <Sun size={32} />
              </div>
              <h3>Météo Précise</h3>
              <p>
                Anticipez le climat de votre destination pour mieux faire vos
                valises.
              </p>
            </div>
            <div className="service-card">
              <div className="icon-bg">
                <ShieldCheck size={32} />
              </div>
              <h3>Sécurité & Alertes</h3>
              <p>
                Recevez des notifications en cas de retard ou de changement de
                porte.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- (SECTION PARTENAIRES SUPPRIMÉE ICI) --- */}

      {/* --- FOOTER --- */}
      <footer className="footer" id="contact">
        <div className="footer-content">
          <div className="footer-col">
            <h3>TravelBuddy</h3>
            <p>
              Votre passeport pour une expérience de voyage sans stress.
              Explorez, rêvez, découvrez.
            </p>
          </div>
          <div className="footer-col">
            <h4>Liens Rapides</h4>
            <ul>
              <li>
                <a href="#">Accueil</a>
              </li>
              <li>
                <a href="#">Destinations</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Confidentialité</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Suivez-nous</h4>
            <div className="social-icons">
              <Instagram size={24} />
              <Facebook size={24} />
              <Twitter size={24} />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 TravelBuddy. Fait avec 💙 pour les voyageurs.</p>
        </div>
      </footer>
    </>
  );
};

export default Home;
