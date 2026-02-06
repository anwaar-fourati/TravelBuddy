import { useState } from "react";
import FlightSearch from "../components/FlightSearch";
import FlightCard from "../components/FlightCard";

function SearchFlights() {
  const [results, setResults] = useState([]);

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          margin: "40px 0",
          color: "#333",
          fontSize: "2.5rem",
        }}
      >
        Rechercher un vol
      </h1>

      {/* ICI ON PASSE BIEN setResults COMME PROP */}
      <FlightSearch onResults={setResults} />

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 20px" }}>
        {results.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              fontSize: "1.4rem",
              color: "#777",
              marginTop: 100,
            }}
          >
            Entrez un départ et une destination pour voir les vols disponibles
          </p>
        ) : (
          results.map((flight, i) => (
            <FlightCard
              key={i}
              flight={flight}
              refreshList={() => setResults([...results])}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default SearchFlights;
