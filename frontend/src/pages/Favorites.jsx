import {  useState } from "react";
import { getFavoritePlacesByUserId, toggleFavoritePlace } from "../services/api";

function Favorites() {
  const [favoritePlaces, setFavoritePlaces] = useState([]);
  const userId = "6922e5362d6fc6d0872bddb6"; // Use the correct user ID

  const loadFavoritePlaces = async () => {
    try {
      const res = await getFavoritePlacesByUserId(userId);
      setFavoritePlaces(res.data || []);
    } catch (error) {
      console.error("Erreur lors de la récupération des favoris lieux :", error);
    }
  };

  

  const removeFavoritePlace = async (place) => {
    try {
      await toggleFavoritePlace(place, userId); // Pass the entire place object
      loadFavoritePlaces(); // Reload the list after removal
    } catch (error) {
      console.error("Erreur lors de la suppression du favori lieu :", error);
    }
  };

  return (
    <div style={{ padding: 30, minHeight: "80vh" }}>
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: 40 }}>
        Mes Lieux Favoris
      </h1>

      {favoritePlaces.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "1.4rem", color: "#888" }}>
          Aucun lieu en favori pour le moment
        </p>
      ) : (
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          {favoritePlaces.map((place) => (
            <div
              key={place.id}
              style={{
                background: "white",
                borderRadius: 15,
                padding: 20,
                marginBottom: 20,
                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                position: "relative",
              }}
            >
              <button
                onClick={() => removeFavoritePlace(place)}
                style={{
                  position: "absolute",
                  top: 15,
                  right: 15,
                  background: "#ff4757",
                  color: "white",
                  border: "none",
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                X
              </button>

              <h3>{place.name}</h3>
              <p style={{ fontSize: "1.3rem", margin: "10px 0" }}>
                <strong>{place.address}</strong>
              </p>
              <p>Category: {place.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
