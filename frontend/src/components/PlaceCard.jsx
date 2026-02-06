import React from 'react';
import '../styles/PlaceCard.css';
import heartEmpty from '../assets/coeur.png';
import heartFilled from '../assets/coeur 2.png';

const PlaceCard = ({ place, isFavorite, onToggleFavorite }) => {
  // Vérification si une photo existe
  const hasPhoto = place.photoUrls && place.photoUrls.length > 0;
  const photoUrl = hasPhoto ? place.photoUrls[0] : null;

  // Vérification si le titre existe
  const hasTitle = place.name && place.name.trim() !== "";

  // Afficher la carte si elle a un titre OU une photo
  if (!hasTitle && !hasPhoto) return null;

  return (
    <div className="place-card">
      {/* Bouton favori (toujours visible) */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('Clic sur favori pour:', place.name);
          onToggleFavorite(place);
        }}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'transparent',
          border: 'none',
          width: '44px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 10,
          transition: 'all 0.2s ease',
          padding: 0
        }}
      >
        <img
          src={isFavorite ? heartFilled : heartEmpty}
          alt="Favori"
          style={{
            width: '28px',
            height: '28px',
            objectFit: 'contain'
          }}
        />
      </button>

      {/* Image (si elle existe) */}
      {hasPhoto && (
        <img 
          src={photoUrl} 
          alt={place.name || "Lieu"} 
          className="place-card-image" 
        />
      )}

      <div className="place-card-content">
        {/* N'affiche le titre QUE s'il existe */}
        {hasTitle && <h3 className="place-card-title">{place.name}</h3>}
        
        <p className="place-card-address">{place.address}</p>
        
        <div className="place-card-details">
          {place.rating > 0 && (
            <div className="place-card-rating">
              ⭐ <span>{place.rating.toFixed(1)} ({place.userRatingCount})</span>
            </div>
          )}
          
          {place.websiteUri && (
             <div className="place-card-website">
                <a href={place.websiteUri} target="_blank" rel="noopener noreferrer">
                    Site Web
                </a>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;