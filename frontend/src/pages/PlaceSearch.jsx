import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import PlaceSearch from '../components/PlaceSearch';
import PlaceCard from '../components/PlaceCard';
import { themeStyles } from '../styles/styles';
import { getFavoritePlacesByUserId, toggleFavoritePlace } from '../services/api';

const PagePlaceSearch = () => {
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [favoritesSet, setFavoritesSet] = useState(new Set());
  const [loadingFavorites, setLoadingFavorites] = useState(false);

  const loadFavorites = async () => {
    setLoadingFavorites(true);
    try {
      const user = JSON.parse(localStorage.getItem('user')) || { id: '999' };
      const userId = user.id || '999';
      
      const response = await getFavoritePlacesByUserId(userId); // Use the correct API function
      const places = response.data || response || [];
      setFavorites(Array.isArray(places) ? places : []);
      
      // Construire l'ensemble des favoris
      const favIds = new Set();
      places.forEach((place) => {
        favIds.add(place.id);
      });
      setFavoritesSet(favIds);
    } catch (err) {
      console.error('Erreur lors du chargement des favoris:', err);
      setFavorites([]);
    } finally {
      setLoadingFavorites(false);
    }
  };

  const handleToggleFavorite = async (place) => {
    try {
      const user = JSON.parse(localStorage.getItem('user')) || { id: '999' };
      const userId = user.id || '999';
      console.log("Toggling favorite for place:", place);
      console.log("User ID:", userId);

      await toggleFavoritePlace(place, userId); // Pass the entire place object
      
      // Rafraîchir la liste des favoris
      await loadFavorites();
    } catch (err) {
      console.error('Erreur toggle favori:', err);
    }
  };

  const toggleFavoritesSection = async () => {
    if (!showFavorites) {
      // Charger les favoris quand on affiche la section
      await loadFavorites();
    }
    setShowFavorites(!showFavorites);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F6FEFD' }}>
      <Navbar />

      <main style={{ ...themeStyles.container, paddingTop: 30, paddingBottom: 60 }}>
        <section style={{ textAlign: 'left', marginBottom: 20 }}>
          <h2 style={{ color: '#004D40', margin: 0 }}>Recherche de lieux</h2>
          <p style={{ color: '#546E7A', marginTop: 6 }}>
            Trouvez des hôtels, restaurants et attractions — filtrez par catégorie.
          </p>
        </section>

        {/* Lien pour afficher/masquer les favoris */}
        <div style={{ marginBottom: 30 }}>
          <button
            onClick={toggleFavoritesSection}
            style={{
              background: showFavorites ? '#00796B' : '#4DB6AC',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1rem',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = '#00796B'}
            onMouseLeave={(e) => e.target.style.background = showFavorites ? '#00796B' : '#4DB6AC'}
          >
            {showFavorites ? '✓ Masquer mes favoris' : '❤️ Afficher mes favoris'}
          </button>
        </div>

        {/* Section des favoris (affichée conditionnellement) */}
        {showFavorites && (
          <section style={{ 
            background: 'white', 
            borderRadius: '16px', 
            padding: '30px',
            marginBottom: '40px',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.07)',
            border: '1px solid #E0F2F1'
          }}>
            <h3 style={{ color: '#004D40', marginTop: 0 }}>Mes Favoris ❤️</h3>
            
            {loadingFavorites ? (
              <p style={{ color: '#4DB6AC', fontWeight: 'bold' }}>Chargement des favoris...</p>
            ) : favorites.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
                {favorites.map((place) => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    isFavorite={favoritesSet.has(place.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <p style={{ color: '#888', fontStyle: 'italic' }}>
                Vous n'avez pas encore de favoris. Cherchez des lieux et ajoutez-les à vos favoris !
              </p>
            )}
          </section>
        )}

        {/* Section de recherche */}
        <section>
          <PlaceSearch />
        </section>
      </main>
    </div>
  );
};

export default PagePlaceSearch;
