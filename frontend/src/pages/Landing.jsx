import { Link } from "react-router-dom";

function Landing() {
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1
        style={{ fontSize: "4.5rem", marginBottom: "20px", fontWeight: "bold" }}
      >
        TravelBuddy
      </h1>
      <p
        style={{
          fontSize: "1.6rem",
          maxWidth: "900px",
          marginBottom: "50px",
          lineHeight: "1.6",
        }}
      >
        Trouve ton vol parfait, garde tes favoris, et suis les avions en direct
        dans le monde entier
      </p>

      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Link
          to="/search"
          style={{
            padding: "18px 50px",
            background: "white",
            color: "#667eea",
            borderRadius: "50px",
            fontSize: "1.4rem",
            textDecoration: "none",
            fontWeight: "bold",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          }}
        >
          Rechercher un vol
        </Link>

        <Link
          to="/map"
          style={{
            padding: "18px 50px",
            background: "transparent",
            color: "white",
            border: "3px solid white",
            borderRadius: "50px",
            fontSize: "1.4rem",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Voir la carte live
        </Link>
      </div>

      <p style={{ marginTop: "80px", fontSize: "1.2rem", opacity: 0.9 }}>
        + de 15 000 vols en temps réel • Favoris illimités • 100% gratuit
      </p>
    </div>
  );
}

export default Landing; // CETTE LIGNE EST OBLIGATOIRE
