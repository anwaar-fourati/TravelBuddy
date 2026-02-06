import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👇 AJOUT : Import pour la redirection
import Logo from "./Logo";
import { User, Mail, Lock } from "lucide-react";
import { registerUser } from "../services/api";

const SignUpForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate(); // 👇 AJOUT : Hook navigation

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Appel au Backend
      const response = await registerUser(formData);
      console.log("Inscription réussie", response.data);

      // 👇 AJOUT : LOGIQUE D'AUTO-LOGIN
      // Ton backend renvoie l'objet User créé, donc on peut le stocker direct !
      localStorage.setItem("user", JSON.stringify(response.data));

      alert(`Bienvenue ${response.data.username} !`);

      // 👇 AJOUT : Redirection immédiate vers le dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error("Erreur inscription", err);
      setError(err.response?.data?.message || "Erreur lors de l'inscription.");
    }
  };

  return (
    <div className="form-container sign-up-container">
      <form onSubmit={handleRegister}>
        <div className="logo-small">
          <Logo width={40} height={40} />
        </div>
        <h1>Créer un compte</h1>
        {error && (
          <p style={{ color: "red", fontSize: "12px", margin: "5px 0" }}>
            {error}
          </p>
        )}
        <div className="social-container">
          <span className="text-muted">Utilisez votre email pour voyager</span>
        </div>
        <div className="input-wrapper">
          <User className="icon" size={18} />
          <input
            type="text"
            name="username"
            placeholder="Nom d'utilisateur"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-wrapper">
          <Mail className="icon" size={18} />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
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
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button className="btn-primary" type="submit">
          S'inscrire
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
