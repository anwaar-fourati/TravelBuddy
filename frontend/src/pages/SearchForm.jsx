import React from "react";
// IMPORTANT : Assure-toi que le chemin est correct
import planeVideo from "../assets/plane.mp4"; 

const SearchForm = ({
  origin,
  setOrigin,
  city,
  setCity,
  start,
  setStart,
  end,
  setEnd,
  onSearch,
  loading
}) => {
  
  const today = new Date().toISOString().split("T")[0];

  const handleStartChange = (e) => {
    setStart(e.target.value);
    // Si la nouvelle date de départ est après la date de retour, on efface le retour
    if (end && e.target.value > end) {
      setEnd("");
    }
  };

  return (
    <div className="hero-section">
      <style>{`
        /* CONTAINER GLOBAL */
        .hero-section {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 85vh;
          max-width: 1600px;
          margin: 0 auto;
          gap: 50px;
          padding: 20px 50px;
        }

        /* --- PARTIE GAUCHE : VIDÉO --- */
        .video-container {
          flex: 1.2;
          height: 600px;
          position: relative;
          border-radius: 40px;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(0,0,0,0.2);
        }

        .hero-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.6));
          z-index: 1;
        }

        .video-content {
          position: absolute;
          bottom: 40px;
          left: 40px;
          z-index: 2;
          color: white;
          text-align: left;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 15px;
          text-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }

        .hero-subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
          max-width: 400px;
        }

        /* --- PARTIE DROITE : FORMULAIRE --- */
        .form-wrapper {
          flex: 0.8;
          max-width: 450px;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(20px);
          padding: 40px;
          border-radius: 35px;
          box-shadow: 0 20px 60px rgba(0, 121, 107, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.8);
          text-align: left;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* Styles Inputs */
        .input-group { margin-bottom: 20px; position: relative; }
        
        .label-modern {
          display: block; font-size: 0.75rem; font-weight: 800; color: #00695C;
          text-transform: uppercase; margin-bottom: 8px; letter-spacing: 1px;
        }

        .input-modern {
          width: 100%; padding: 15px 15px 15px 45px;
          border-radius: 15px; border: 2px solid transparent;
          background: #F4F8F7; color: #37474F;
          font-weight: 600; font-size: 1rem; outline: none; transition: 0.3s;
        }
        .input-modern:focus {
          background: white; border-color: #009688;
          box-shadow: 0 0 0 4px rgba(0, 150, 136, 0.1);
        }

        .input-icon { position: absolute; left: 15px; bottom: 15px; opacity: 0.6; }

        .btn-search {
          width: 100%; padding: 18px; border: none; border-radius: 18px;
          background: linear-gradient(135deg, #009688, #004D40);
          color: white; font-size: 1.1rem; font-weight: bold; cursor: pointer;
          box-shadow: 0 10px 20px rgba(0, 77, 64, 0.2); transition: 0.3s;
        }
        .btn-search:hover { transform: translateY(-2px); box-shadow: 0 15px 30px rgba(0, 77, 64, 0.3); }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .hero-section { flex-direction: column; padding: 20px; }
          .video-container { width: 100%; height: 300px; margin-bottom: 20px; }
          .form-wrapper { width: 100%; max-width: 100%; }
        }
      `}</style>

      {/* --- GAUCHE : BLOC VIDÉO --- */}
      <div className="video-container">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src={planeVideo} type="video/mp4" />
          Votre navigateur ne supporte pas la vidéo.
        </video>
        
        <div className="video-overlay"></div>
        <div className="video-content">
          <h1 className="hero-title">
            Prêt à <br/>s'envoler ?
          </h1>
          <p className="hero-subtitle">
            Explorez le monde avec nos meilleures offres. 
            L'aventure n'attend que vous.
          </p>
        </div>
      </div>

      {/* --- DROITE : FORMULAIRE (Aller-Retour uniquement) --- */}
      <div className="form-wrapper">
        
        <div className="input-group">
          <label className="label-modern">Départ</label>
          <span className="input-icon">🛫</span>
          <input
            type="text"
            className="input-modern"
            placeholder="Ville de départ (ex: Tunis)"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label className="label-modern">Destination</label>
          <span className="input-icon">🛬</span>
          <input
            type="text"
            className="input-modern"
            placeholder="Ville d'arrivée (ex: Paris)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="label-modern">Aller</label>
            <input
              type="date"
              className="input-modern"
              style={{ paddingLeft: '15px' }}
              value={start}
              min={today}
              onChange={handleStartChange}
            />
          </div>

          <div className="input-group" style={{ flex: 1 }}>
            <label className="label-modern">Retour</label>
            <input
              type="date"
              className="input-modern"
              style={{ paddingLeft: '15px' }}
              value={end}
              min={start || today}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
        </div>

        <button className="btn-search" onClick={onSearch} disabled={loading}>
          {loading ? "Recherche..." : "Rechercher ✈️"}
        </button>

      </div>
    </div>
  );
};

export default SearchForm;