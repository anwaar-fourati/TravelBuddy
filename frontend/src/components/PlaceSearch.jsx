import React, { useState } from 'react';
import { searchPlaces, toggleFavoritePlace, getFavoritePlacesByUserId } from '../services/api';
import { themeStyles } from '../styles/styles';
import PlaceCard from './PlaceCard';

const cardStyle = {
  background: 'white',
  borderRadius: '16px',
  padding: '30px',
  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.07)',
  border: '1px solid #E0F2F1',
};

const PlaceSearch = ({ onNavigateToFavorites }) => {
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('accommodation.hotel');
  const [places, setPlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(new Set());

  const fetchFavorites = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user && user.id) {
        const favResponse = await getFavoritePlacesByUserId(user.id);
        const favoriteIds = new Set((favResponse.data || []).map(p => p.placeId || p.id));
        setFavorites(favoriteIds);
      }
    } catch (err) {
      console.error("Erreur lors de la récupération des favoris:", err);
    }
  };

  // Charger les favoris au montage du composant
  useState(() => {
    fetchFavorites();
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!city || city.trim() === '') {
      setError("Veuillez entrer le nom d'une ville.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setPlaces([]);

    try {
      const query = city.trim();
      const results = await searchPlaces(query, category);

      // Client-side filtering : city + photo OBLIGATOIRE
      let finalResults = results;
      if (city && city.trim() !== '') {
        const cityLower = city.trim().toLowerCase();
        finalResults = results.filter((place) => {
          const placeCity = (place.city || place.address || place.name || '')
            .toString()
            .toLowerCase();
          return placeCity.includes(cityLower);
        });
      }

      setPlaces(finalResults);
      if (finalResults.length === 0) {
        setError("Aucun lieu trouvé pour cette recherche.");
      }
    } catch (err) {
      setError(err.message || "Une erreur est survenue lors de la recherche.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleFavorite = async (place) => {
    try {
      const user = JSON.parse(localStorage.getItem('user')) || { id: '999' };
      const userId = user.id || '999';
      const placeKey = place.id || place.placeId || place.name;
      
      const newFavorites = new Set(favorites);
      if (newFavorites.has(placeKey)) {
        newFavorites.delete(placeKey);
      } else {
        newFavorites.add(placeKey);
      }
      setFavorites(newFavorites);
      
      await toggleFavoritePlace(place, userId);
      
    } catch (err) {
      console.error('Erreur toggle favori:', err);
      const placeKey = place.id || place.placeId || place.name;
      const newFavorites = new Set(favorites);
      if (newFavorites.has(placeKey)) {
        newFavorites.delete(placeKey);
      } else {
        newFavorites.add(placeKey);
      }
      setFavorites(newFavorites);
    }
  };

  return (
    <>
      {/* Lien vers les favoris en haut à gauche */}
      <div style={{ marginBottom: '30px' }}>
        <a
          onClick={onNavigateToFavorites}
          style={{
            color: '#2474b6',
            textDecoration: 'none',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '1rem',
            display: 'inline-block',
            padding: '8px 0'
          }}
          onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
          onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
        >
         Mes Lieux Favoris
        </a>
      </div>

      <div style={cardStyle}>
        <form onSubmit={handleSearch}>
          <div style={themeStyles.row}>
            <div style={{ ...themeStyles.inputGroup, minWidth: 320 }}>
              <label htmlFor="city" style={themeStyles.label}>Ville</label>
              <input
                type="text"
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex: Sousse, Paris..."
                style={themeStyles.input}
              />
            </div>

            <div style={themeStyles.inputGroup}>
              <label htmlFor="category" style={themeStyles.label}>Catégorie</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={themeStyles.input}
              >
                <option value="accommodation.hotel">Hôtels</option>
                <option value="catering.restaurant">Restaurants</option>
                <option value="tourism.attraction">Lieux touristiques</option>
                <option value="commercial.shopping_mall">Centres commerciaux</option>
              </select>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button type="submit" style={themeStyles.button} disabled={isLoading}>
              {isLoading ? 'Recherche...' : 'Rechercher'}
            </button>
          </div>
        </form>
      </div>

      {/* Section des résultats */}
      <div style={{ marginTop: '50px' }}>
        {isLoading && <p style={{color: '#2474b6', fontWeight: 'bold'}}>Chargement des résultats...</p>}
        
        {error && <p style={{ color: '#E57373' }}>{error}</p>}
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
          {places.map((place) => {
            const placeKey = place.id || place.placeId || place.name;
            return (
              <PlaceCard
                key={placeKey}
                place={place}
                isFavorite={favorites.has(placeKey)}
                onToggleFavorite={handleToggleFavorite}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};export default PlaceSearch;