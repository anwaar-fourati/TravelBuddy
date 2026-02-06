import React, { useState } from "react";
import "../styles/auth.css"; // On renomme le css pour être cohérent
import SignInForm from "../components/SignInForm"; // Import du Login
import SignUpForm from "../components/SignUpForm"; // Import du Signup

const AuthPage = () => {
  // C'est ce state qui gère l'animation (False = Login visible, True = Signup visible)
  const [isRightPanelActive, setIsRightPanelActive] = useState(false);

  return (
    <div className="auth-body">
      <div
        className={`container ${
          isRightPanelActive ? "right-panel-active" : ""
        }`}
        id="container"
      >
        {/* 1. Le Formulaire d'Inscription (importé) */}
        <SignUpForm />

        {/* 2. Le Formulaire de Connexion (importé) */}
        <SignInForm />

        {/* 3. L'Overlay (Le panneau bleu qui glisse) */}
        <div className="overlay-container">
          <div className="overlay">
            {/* Panneau GAUCHE (Visible quand on est sur le formulaire Login) */}
            <div className="overlay-panel overlay-left">
              <h1>Re-bonjour !</h1>
              <p>
                Pour rester connecté avec nous, veuillez vous connecter avec vos
                informations.
              </p>
              <button
                className="ghost"
                onClick={() => setIsRightPanelActive(false)}
              >
                Se connecter
              </button>
            </div>

            {/* Panneau DROIT (Visible quand on est sur le formulaire Signup) */}
            <div className="overlay-panel overlay-right">
              <h1>L'aventure commence !</h1>
              <p>
                Entrez vos détails personnels et commencez votre voyage avec
                TravelBuddy.
              </p>
              <button
                className="ghost"
                onClick={() => setIsRightPanelActive(true)}
              >
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
