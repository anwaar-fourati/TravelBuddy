import axios from "axios";

// Assure-toi que le port est bon (8080 ou 8081 selon ta config Spring Boot)
const API = axios.create({ baseURL: "http://localhost:8084/api" });

// ----- AUTHENTIFICATION -----
export const registerUser = (userData) => API.post("/users/signup", userData);
export const loginUser = (credentials) => API.post("/users/login", credentials);

// ----- VOLS & MÉTÉO -----
export const searchFlights = (from, to, userId = "999") =>
  API.get(`/external-flights?from=${from}&to=${to}&userId=${userId}`);

export const getWeatherPeriod = (city, start, end) =>
  API.get(`/weather/period?city=${city}&start=${start}&end=${end}`);

// ----- GESTION DES FAVORIS (Mise à jour pour ton UserController) -----

// Récupérer la liste
export const getFavorites = (userId) => 
  API.get(`/users/${userId}/favorites`);

// Ajouter un favori (On envoie flightId dans le body)
export const addFavorite = (userId, flightData) => {
  // Astuce : On transforme l'objet vol entier en String pour le stocker dans le backend
  // car le backend stocke une List<String>
  const flightString = JSON.stringify(flightData); 
  return API.post(`/users/${userId}/favorites`, { flightId: flightString });
};

// Supprimer un favori (On envoie flightId en paramètre d'URL)
export const removeFavorite = (userId, flightData) => {
  const flightString = JSON.stringify(flightData);
  // encodeURIComponent est vital ici car le JSON contient des caractères spéciaux
  return API.delete(`/users/${userId}/favorites?flightId=${encodeURIComponent(flightString)}`);
};

// ----- PLACES (LIEUX) -----
export const searchPlaces = async (city, category) => {
  try {
    const response = await API.get(`/places/search?city=${city}&category=${category}`);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la recherche de lieux :", error);
    throw error;
  }
};



export const toggleFavorite = (viewedId, userId) => {
  return API.post("/places/favorite", null, { 
    params: { viewedId, userId } 
  });
};

export const toggleFavoritePlace = (placeData, userId) => {
  return API.post(`/places/favorites/toggle?userId=${userId}`, placeData);
};

export const getFavoritePlaces = (userId) => {
  return API.get(`/places/favorites/${userId}`);
};

export const getFavoritePlacesByUserId = (userId) => {
  return API.get(`/places/favorites/${userId}`);
};

// ----- CONVERSION DE MONNAIE -----
export const convertCurrency = (amount, from, to) => {
  return API.get("/places/convert", { 
    params: { amount, from, to } 
  });
};