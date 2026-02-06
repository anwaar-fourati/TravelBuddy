import { useState } from "react";
import { searchFlights } from "../services/api";

export default function FlightSearch({ onResults }) {
  const [from, setFrom] = useState("TUN");
  const [to, setTo] = useState("CDG");

  const search = async () => {
    try {
      const res = await searchFlights(from.toUpperCase(), to.toUpperCase());
      onResults(res.data || []);
    } catch (err) {
      console.log("Erreur recherche :", err);
      onResults([]);
    }
  };

  return (
    <div
      style={{ padding: "40px", textAlign: "center", background: "#f8f9fa" }}
    >
      <input
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        placeholder="De (ex: TUN)"
        style={{
          padding: 15,
          width: 160,
          fontSize: "1.1rem",
          margin: 8,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />
      <input
        value={to}
        onChange={(e) => setTo(e.target.value)}
        placeholder="Vers (ex: CDG)"
        style={{
          padding: 15,
          width: 160,
          fontSize: "1.1rem",
          margin: 8,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={search}
        style={{
          padding: "15px 50px",
          background: "#ff6b6b",
          color: "white",
          border: "none",
          borderRadius: 8,
          fontSize: "1.2rem",
          cursor: "pointer",
          marginLeft: 15,
        }}
      >
        Rechercher
      </button>
    </div>
  );
}
