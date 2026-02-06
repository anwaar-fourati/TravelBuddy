import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { Mail, Lock } from "lucide-react";
import { loginUser } from "../services/api";

const SignInForm = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await loginUser(loginData);
      console.log("Connexion réussie", response.data);

      // 1. Sauvegarder l'utilisateur
      localStorage.setItem("user", JSON.stringify(response.data));

      // 2. 👇 CORRECTION ICI : Rediriger vers le Dashboard au lieu de l'accueil
      navigate("/dashboard");
    } catch (err) {
      console.error("Erreur connexion", err);
      setError("Email ou mot de passe incorrect.");
    }
  };

  return (
    <div className="form-container sign-in-container">
      <form onSubmit={handleLogin}>
        <div className="logo-small">
          <Logo width={50} height={50} />
        </div>
        <h1>Bon retour !</h1>
        {error && (
          <p style={{ color: "red", fontSize: "12px", margin: "5px 0" }}>
            {error}
          </p>
        )}
        <div className="social-container">
          <span className="text-muted">Connectez-vous pour continuer</span>
        </div>
        <div className="input-wrapper">
          <Mail className="icon" size={18} />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={loginData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-wrapper">
          <Lock className="icon" size={18} />
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={loginData.password}
            onChange={handleChange}
            required
          />
        </div>
        <a href="#" className="forgot-pass">
          Mot de passe oublié ?
        </a>
        <button className="btn-primary" type="submit">
          Se connecter
        </button>
      </form>
    </div>
  );
};

export default SignInForm;
