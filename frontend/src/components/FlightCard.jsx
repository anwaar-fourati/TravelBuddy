import { useState } from "react";
import { toggleFavorite } from "../services/api";

export default function FlightCard({ flight, refreshList }) {
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    setLoading(true);
    await toggleFavorite({
      userId: "999",
      flightNumber: flight.flightNumber,
      company: flight.company,
      from: flight.from,
      to: flight.to,
      departureTime: flight.departureTime,
    });
    refreshList();
    setLoading(false);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 15,
        margin: 15,
        position: "relative",
        background: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3>
        {flight.company} • {flight.flightNumber}
      </h3>
      <p>
        <strong>{flight.from}</strong> → <strong>{flight.to}</strong>
      </p>
      <p>
        Prix ≈ {flight.price?.toFixed(2)} € • Durée: {flight.duration}
      </p>
      <button
        onClick={toggle}
        disabled={loading}
        style={{
          position: "absolute",
          top: 15,
          right: 15,
          background: "none",
          border: "none",
          fontSize: "30px",
          cursor: "pointer",
        }}
      >
        {flight.isFavorite ? "❤️" : "♡"}
      </button>
    </div>
  );
}
