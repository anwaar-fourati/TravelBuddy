// src/pages/LiveMap.jsx → VERSION FINALE QUI VA TOUT AFFICHER
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const planeIcon = L.divIcon({
  html: '<img src="https://img.icons8.com/fluency/48/airplane-take-off.png" style="width:40px;height:40px"/>',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

function LiveMap() {
  const [flights, setFlights] = useState([]);
  const [status, setStatus] = useState("Connexion à l'API...");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:8084/api/live-flights");
        const data = await res.json();

        if (Array.isArray(data) && data.length > 0) {
          const valid = data.filter((f) => f.lat && f.lon);
          setFlights(valid);
          setStatus(`${valid.length} avions en direct`);
        } else {
          setStatus("API connectée – en attente des premiers avions...");
        }
      } catch (err) {
        setStatus("Erreur de connexion");
      }
    };

    load();
    const id = setInterval(load, 8000); // toutes les 8 secondes
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <MapContainer
        center={[36.8, 10.2]}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {flights.map((f) => (
          <Marker
            key={f.icao24}
            position={[f.lat, f.lon]}
            icon={planeIcon}
            rotationAngle={f.heading || 0}
            rotationOrigin="center"
          >
            <Popup>
              <strong style={{ color: "#e74c3c", fontSize: "1.5em" }}>
                {f.callsign?.trim() || "Inconnu"}
              </strong>
              <br />
              Altitude: {(f.altitude || 0).toLocaleString()} m
              <br />
              Vitesse: {f.speed || 0} km/h
            </Popup>
          </Marker>
        ))}

        <div
          style={{
            position: "fixed",
            top: 10,
            left: 10,
            background: flights.length > 0 ? "#27ae60" : "#e67e22",
            color: "white",
            padding: "15px 20px",
            borderRadius: "12px",
            zIndex: 10000,
            fontWeight: "bold",
            fontSize: "16px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          }}
        >
          TravelBuddy Live
          <br />
          {status}
        </div>
      </MapContainer>
    </div>
  );
}

export default LiveMap;
