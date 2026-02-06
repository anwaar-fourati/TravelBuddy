import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar"; 
import LiveMap from "./LiveMap"; // Assure-toi que LiveMap.jsx est dans le même dossier ou ajuste le chemin
import PlaceSearch from '../components/PlaceSearch';
import "../styles/dashboard.css";
import { searchFlights, getWeatherPeriod, addFavorite, getFavorites, removeFavorite, getFavoritePlacesByUserId, toggleFavoritePlace } from "../services/api";
import { 
  Calendar, MapPin, Wind, Droplets, 
  Info, Quote, ThermometerSun, AlertCircle,
  CloudSun, Sun, CloudRain, CloudLightning, Snowflake, Cloud, CloudFog,
  Plane, ArrowRight, Clock, Briefcase, AlertTriangle, Heart, Trash2, Star 
} from "lucide-react";
import PlaceCard from '../components/PlaceCard';
import CurrencyConverter from "./CurrencyConverter";

// --- STYLES MODERNES ---
const styles = {
  dashboardLayout: { display: "flex", minHeight: "100vh", backgroundColor: "#f4f7fa" },
  content: { flex: 1, padding: "30px", overflowY: "auto", display: "flex", flexDirection: "column" },
  sectionTitle: { fontSize: "24px", fontWeight: "700", color: "#2c3e50", marginBottom: "25px", display: "flex", alignItems: "center", gap: "10px" },
  
  // Formulaires
  searchBarContainer: { background: "white", padding: "20px", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", display: "flex", gap: "15px", alignItems: "center", flexWrap: "wrap", border: "1px solid #edf2f7" },
  inputGroup: { flex: 1, display: "flex", flexDirection: "column", gap: "5px", minWidth: "150px" },
  label: { fontSize: "12px", textTransform: "uppercase", fontWeight: "bold", color: "#a0aec0", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "5px" },
  modernInput: { width: "100%", padding: "12px 15px", borderRadius: "10px", border: "2px solid #edf2f7", fontSize: "15px", fontWeight: "500", color: "#2d3748", transition: "border-color 0.2s", outline: "none", background: "#f9fafb" },
  readOnlyBox: { width: "100%", padding: "12px 15px", borderRadius: "10px", background: "#e3f2fd", color: "#1565c0", fontWeight: "bold", border: "1px solid #90caf9", display: "flex", alignItems: "center", gap: "10px" },
  
  // Boutons
  btnPrimary: { background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", padding: "14px 30px", border: "none", borderRadius: "12px", fontWeight: "bold", fontSize: "15px", cursor: "pointer", boxShadow: "0 4px 15px rgba(118, 75, 162, 0.4)", height: "50px", display: "flex", alignItems: "center", justifyContent: "center" },
  btnBlue: { background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", color: "white", padding: "14px 30px", border: "none", borderRadius: "12px", fontWeight: "bold", fontSize: "15px", cursor: "pointer", boxShadow: "0 4px 15px rgba(0, 198, 255, 0.4)", height: "50px", display: "flex", alignItems: "center", justifyContent: "center" },
  btnFav: { background: "#ffebee", color: "#e53935", padding: "10px 20px", borderRadius: "8px", border: "1px solid #ffcdd2", cursor: "pointer", fontWeight: "bold", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", transition: "0.2s" },
  btnDelete: { background: "#fff", color: "#e53935", padding: "10px", borderRadius: "8px", border: "1px solid #e53935", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },

  // Cartes Vols
  flightCard: { background: "white", borderRadius: "16px", padding: "20px", marginBottom: "20px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", border: "1px solid #f0f0f0", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px", transition: "transform 0.2s" },
  flightRoute: { display: "flex", alignItems: "center", gap: "15px", fontSize: "18px", fontWeight: "bold", color: "#2d3748" },
  flightTime: { color: "#718096", fontSize: "14px", display: "flex", alignItems: "center", gap: "5px" },
  priceTag: { fontSize: "24px", fontWeight: "800", color: "#667eea" },
  
  // Cartes Météo
  weatherGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "25px", marginTop: "30px" },
  weatherCard: { background: "white", borderRadius: "20px", padding: "25px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)", border: "1px solid #fff", position: "relative", overflow: "hidden" },
  weatherHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" },
  tempLarge: { fontSize: "42px", fontWeight: "800", color: "#2d3748", lineHeight: "1" },
  weatherDate: { color: "#718096", fontSize: "14px", fontWeight: "600" },
  weatherDetails: { display: "flex", gap: "15px", margin: "15px 0", background: "#f7fafc", padding: "10px", borderRadius: "10px" },
  detailItem: { display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#4a5568", fontWeight: "500" },
  adviceBox: { background: "#ebf8ff", color: "#2b6cb0", padding: "12px", borderRadius: "10px", fontSize: "13px", lineHeight: "1.5", marginTop: "15px", display: "flex", gap: "8px", alignItems: "flex-start" },
  quoteBox: { fontStyle: "italic", fontSize: "12px", color: "#718096", marginTop: "15px", paddingTop: "15px", borderTop: "1px solid #edf2f7", display: "flex", gap: "5px" },
};

// --- DONNÉES DE DÉMO (Fallback si API vide) ---
const generateMockFlights = (origin, destination) => [
  { airline: "Tunisair", departureTime: "08:30", arrivalTime: "11:00", duration: "2h 30m", price: "250", flightNumber: "TU711" },
  { airline: "Air France", departureTime: "14:15", arrivalTime: "16:45", duration: "2h 30m", price: "320", flightNumber: "AF123" },
  { airline: "Transavia", departureTime: "19:00", arrivalTime: "21:35", duration: "2h 35m", price: "180", flightNumber: "TO456" }
];

// --- COMPOSANT PROFIL ---
const ProfileSection = () => {
  const user = JSON.parse(localStorage.getItem("user")) || { username: "Voyageur", email: "invite@travelbuddy.com" };
  return (
    <div style={{...styles.searchBarContainer, flexDirection: 'column', alignItems: 'flex-start'}}>
      <h2>Mon Profil</h2>
      <p><strong>Nom :</strong> {user.username}</p>
      <p><strong>Email :</strong> {user.email}</p>
      <div style={{marginTop: '10px', padding: '5px 10px', background: '#d4edda', color: '#155724', borderRadius: '5px', fontSize: '12px', fontWeight: 'bold'}}>
        Compte Actif
      </div>
    </div>
  );
};

// --- COMPOSANT RECHERCHE VOLS ---
const FlightsSection = ({ origin, setOrigin, destination, setDestination }) => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isMock, setIsMock] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!origin || !destination) return alert("Veuillez remplir les champs Départ et Arrivée.");
    
    setLoading(true);
    setIsMock(false);
    setFlights([]); 

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const userId = user ? user.id : "999";
      
      const res = await searchFlights(origin, destination, userId);
      
      // Si l'API renvoie des données, on les utilise
      if (res.data && res.data.length > 0) {
        setFlights(res.data);
      } else {
        // Sinon, on utilise les données factices (mode démo)
        setFlights(generateMockFlights(origin, destination));
        setIsMock(true);
      }
    } catch (error) {
      console.error("Erreur API, fallback sur démo", error);
      setFlights(generateMockFlights(origin, destination));
      setIsMock(true);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFavorite = async (flight) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return alert("Vous devez être connecté.");
      
      const flightToSave = { ...flight, originStr: origin, destinationStr: destination };
      
      await addFavorite(user.id, flightToSave);
      alert("Vol ajouté aux favoris ! ❤️");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout aux favoris.");
    }
  };

  return (
    <div>
      <div style={styles.sectionTitle}>✈️ Recherche de Vols</div>
      <form onSubmit={handleSearch} style={styles.searchBarContainer}>
        <div style={styles.inputGroup}>
          <label style={styles.label}><MapPin size={14}/> Départ</label>
          <input style={styles.modernInput} value={origin} onChange={e => setOrigin(e.target.value)} placeholder="Ex: TUN"/>
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}><MapPin size={14}/> Arrivée</label>
          <input style={styles.modernInput} value={destination} onChange={e => setDestination(e.target.value)} placeholder="Ex: PAR"/>
        </div>
        <button type="submit" style={styles.btnPrimary}>{loading ? "Recherche..." : "Trouver un vol"}</button>
      </form>

      <div style={{ marginTop: "30px" }}>
        {isMock && (
          <div style={{ marginBottom: "20px", padding: "10px", background: "#fff3cd", color: "#856404", borderRadius: "10px", fontSize: "13px", display: "flex", alignItems: "center", gap: "10px" }}>
            <AlertTriangle size={16}/><span><strong>Info :</strong> Aucun vol réel trouvé. Affichage de résultats simulés pour la démo.</span>
          </div>
        )}

        {flights.length > 0 ? (
          flights.map((f, i) => (
            <div key={i} style={styles.flightCard}>
              <div style={{ display: "flex", alignItems: "center", gap: "15px", minWidth: "150px" }}>
                <div style={{ background: "#edf2f7", padding: "10px", borderRadius: "50%" }}><Plane size={24} color="#667eea" /></div>
                <div><h4 style={{ margin: 0, color: "#2d3748" }}>{f.airline}</h4><span style={{ fontSize: "12px", color: "#a0aec0" }}>Vol Direct</span></div>
              </div>
              <div style={{ textAlign: "center", minWidth: "200px" }}>
                <div style={styles.flightRoute}>{origin.toUpperCase()} <ArrowRight size={18} color="#cbd5e0"/> {destination.toUpperCase()}</div>
                <div style={styles.flightTime}><span>{f.departureTime}</span><span style={{ borderBottom: "1px dotted #cbd5e0", flex: 1, margin: "0 10px" }}></span><span>{f.arrivalTime}</span></div>
                <div style={{ fontSize: "12px", color: "#718096", marginTop: "5px" }}><Clock size={12} style={{ marginBottom: "-2px" }}/> Durée : {f.duration}</div>
              </div>
              <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
                <div style={styles.priceTag}>{f.price} €</div>
                <button style={styles.btnFav} onClick={() => handleAddFavorite(f)}>
                  <Heart size={16} fill="#e53935" /> Favoris
                </button>
              </div>
            </div>
          ))
        ) : (!loading && <div style={{ textAlign: "center", color: "#a0aec0", padding: "40px" }}><Briefcase size={48} style={{ opacity: 0.2, marginBottom: "10px" }}/><p>Entrez une destination pour voir les vols disponibles.</p></div>)}
      </div>
    </div>
  );
};

// --- COMPOSANT FAVORIS ---
const FavoriteFlightsSection = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;
      const res = await getFavorites(user.id);
      
      const parsedFavorites = res.data.map(itemStr => {
        try { return JSON.parse(itemStr); } catch (e) { return null; }
      }).filter(item => item !== null);

      setFavorites(parsedFavorites);
    } catch (error) {
      console.error("Erreur récupération favoris", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFavorites(); }, []);

  const handleDelete = async (flight) => {
    if(!window.confirm("Supprimer ce favori ?")) return;
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await removeFavorite(user.id, flight);
      setFavorites(favorites.filter(f => f.flightNumber !== flight.flightNumber));
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la suppression.");
    }
  };

  return (
    <div>
      <div style={styles.sectionTitle}><Star size={24} color="#f6ad55" fill="#f6ad55"/> Mes Vols Favoris</div>
      {loading ? <p>Chargement...</p> : (
        favorites.length > 0 ? (
          favorites.map((f, i) => (
            <div key={i} style={{...styles.flightCard, borderLeft: "5px solid #f6ad55"}}>
               <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <div style={{ background: "#fffaf0", padding: "10px", borderRadius: "50%" }}><Plane size={24} color="#f6ad55" /></div>
                  <div><h4 style={{ margin: 0, color: "#2d3748" }}>{f.airline}</h4><span style={{ fontSize: "12px", color: "#a0aec0" }}>{f.flightNumber}</span></div>
               </div>
               <div style={{ textAlign: "center" }}>
                  <div style={styles.flightRoute}>{(f.originStr || "DÉPART").toUpperCase()} <ArrowRight size={18} color="#cbd5e0"/> {(f.destinationStr || "ARRIVÉE").toUpperCase()}</div>
                  <div style={styles.flightTime}><span>{f.departureTime}</span> - <span>{f.arrivalTime}</span></div>
               </div>
               <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: "15px" }}>
                  <div style={styles.priceTag}>{f.price} €</div>
                  <button style={styles.btnDelete} onClick={() => handleDelete(f)}>
                    <Trash2 size={18} />
                  </button>
               </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: "center", color: "#a0aec0", padding: "50px" }}>
            <Heart size={48} style={{ opacity: 0.2, marginBottom: "15px" }}/>
            <p>Vous n'avez aucun vol en favoris.</p>
          </div>
        )
      )}
    </div>
  );
};

// --- COMPOSANT FAVORIS LIEUX ---
const FavoritePlacesSection = () => {
  const [favoritePlaces, setFavoritePlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavoritePlaces = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;
      const res = await getFavoritePlacesByUserId(user.id);
      setFavoritePlaces(res.data);
    } catch (error) {
      console.error("Erreur récupération favoris lieux", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavoritePlaces();
  }, []);

  const handleToggleFavorite = async (place) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await toggleFavoritePlace(place, user.id);
      fetchFavoritePlaces(); // Rafraîchir
    } catch (err) {
      console.error("Erreur toggle favori lieu", err);
      alert("Une erreur est survenue.");
    }
  };

  return (
    <div>
      <div style={styles.sectionTitle}><MapPin size={24} color="#38b2ac" /> Mes Lieux Favoris</div>
      {loading ? (
        <p>Chargement...</p>
      ) : favoritePlaces.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
          {favoritePlaces.map((place, i) => (
            <PlaceCard
              key={place.id || place.placeId || i}
              place={place}
              isFavorite={true}
              onToggleFavorite={() => handleToggleFavorite(place)}
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", color: "#a0aec0", padding: "50px" }}>
          <p>Vous n'avez aucun lieu en favoris.</p>
        </div>
      )}
    </div>
  );
};

// --- COMPOSANT MÉTÉO ---
const WeatherSection = ({ defaultCity }) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const handleWeatherSearch = async (e) => {
    e.preventDefault();
    if (!defaultCity) return alert("Veuillez d'abord choisir une destination dans l'onglet 'Vols'.");
    if (!startDate || !endDate) return alert("Veuillez remplir les dates.");
    
    setLoading(true);
    try {
      const res = await getWeatherPeriod(defaultCity, startDate, endDate);
      const uniqueDays = {};
      (res.data || []).forEach(item => { const k = item.date.split('T')[0]; if(!uniqueDays[k]) uniqueDays[k] = item; });
      setWeatherData(Object.values(uniqueDays));
    } catch (error) { console.error("Erreur météo:", error); } finally { setLoading(false); }
  };

  return (
    <div>
      <div style={styles.sectionTitle}>☀️ Prévisions & Conseils</div>
      <form onSubmit={handleWeatherSearch} style={styles.searchBarContainer}>
        <div style={{...styles.inputGroup, flex: 1.5}}>
          <label style={styles.label}><MapPin size={14}/> Destination (Fixée)</label>
          <div style={defaultCity ? styles.readOnlyBox : {...styles.readOnlyBox, background: "#ffebee", color: "#c62828", border: "1px solid #ef9a9a"}}>
             {defaultCity ? <><MapPin size={18}/>{defaultCity}</> : <><AlertCircle size={18}/>Aucune destination</>}
          </div>
        </div>
        <div style={styles.inputGroup}><label style={styles.label}><Calendar size={14}/> Du</label><input type="date" min={today} value={startDate} onChange={e => setStartDate(e.target.value)} style={styles.modernInput}/></div>
        <div style={styles.inputGroup}><label style={styles.label}><Calendar size={14}/> Au</label><input type="date" min={startDate || today} value={endDate} onChange={e => setEndDate(e.target.value)} style={styles.modernInput}/></div>
        <button type="submit" style={styles.btnBlue} disabled={!defaultCity}>{loading ? "..." : "Voir Météo"}</button>
      </form>
      
      <div style={styles.weatherGrid}>
        {weatherData.map((data, i) => {
          const c = (data.condition || data.description || "").toLowerCase();
          let Icon = CloudSun;
          if (c.includes("sun") || c.includes("clear")) Icon = Sun;
          else if (c.includes("rain")) Icon = CloudRain;
          else if (c.includes("storm")) Icon = CloudLightning;
          else if (c.includes("snow")) Icon = Snowflake;
          else if (c.includes("cloud")) Icon = Cloud;
          else if (c.includes("fog")) Icon = CloudFog;

          return (
            <div key={i} style={styles.weatherCard}>
              <div style={styles.weatherHeader}><div><div style={styles.weatherDate}>{data.date.split("T")[0]}</div><div style={{fontSize: "18px", fontWeight: "bold", marginTop: "5px", color: "#0288d1"}}>{data.condition}</div></div><Icon size={40} color="#00f2fe" strokeWidth={1.5}/></div>
              <div style={{display: "flex", alignItems: "center", gap: "10px"}}><ThermometerSun size={32} color="#2d3748"/><span style={styles.tempLarge}>{data.temperature}°</span></div>
              <div style={styles.weatherDetails}><div style={styles.detailItem}><Droplets size={16} color="#4299e1"/><span>{data.humidity}%</span></div><div style={styles.detailItem}><Wind size={16} color="#a0aec0"/><span>{data.windSpeed} km/h</span></div></div>
              {data.advice && <div style={styles.adviceBox}><Info size={16} style={{minWidth: "16px"}}/><span>{data.advice}</span></div>}
              {data.quote && <div style={styles.quoteBox}><Quote size={12}/><span>"{data.quote}"</span></div>}
            </div>
          );
        })}
      </div>
      {weatherData.length === 0 && !loading && <div style={{textAlign: "center", marginTop: "50px", color: "#a0aec0"}}><CloudSun size={60} style={{opacity: 0.2}}/><p>{defaultCity ? "Sélectionnez vos dates." : "Veuillez d'abord rechercher un vol."}</p></div>}
    </div>
  );
};

// --- SECTION CONVERTISSEUR DEVISES ---
const CurrencyConverterSection = () => {
  return (
    <div>
      <h2 className="section-title">Convertisseur de Devises 💱</h2>
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          marginBottom: "30px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
        }}
      >
        <CurrencyConverter />
      </div>
    </div>
  );
};
// --- DASHBOARD PRINCIPAL ---
const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState("flights");
  const [origin, setOrigin] = useState("TUN");
  const [destination, setDestination] = useState("");

  return (
    <div className="dashboard-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="dashboard-content">
        {activeTab === "profile" && <ProfileSection />}
        
        {activeTab === "flights" && (
          <FlightsSection 
             origin={origin} setOrigin={setOrigin} 
             destination={destination} setDestination={setDestination} 
          />
        )}
        
        {activeTab === "weather" && <WeatherSection defaultCity={destination} />}
        
        {activeTab === "favoriteFlights" && <FavoriteFlightsSection />}

        {activeTab === "favoritePlaces" && <FavoritePlacesSection />}

        {activeTab === "livemap" && (
          <div style={{ height: "calc(100vh - 60px)", width: "100%" }}>
            <div style={styles.sectionTitle}>📡 Trafic Aérien en Direct</div>
            <LiveMap />
          </div>
        )}
        {activeTab === "places" && (
          <div>
            <h2 className="section-title">Recherche de Lieux 📍</h2>
            <PlaceSearch onNavigateToFavorites={() => setActiveTab("favoritePlaces")} />
          </div>
        )}
        
        {activeTab === "convert" && <CurrencyConverterSection />}
      </div>
    </div>
  );
};

export default ClientDashboard;