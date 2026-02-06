import React, { useState } from "react";
import { getWeatherPeriod, searchFlights } from "../services/api";
import { Link } from "react-router-dom";
import SearchForm from "./SearchForm"; 

// --- ICONS ---
const Icons = {
  Sun: () => <span style={{ fontSize: "40px" }}>☀️</span>,
  Cloud: () => <span style={{ fontSize: "40px" }}>☁️</span>,
  Rain: () => <span style={{ fontSize: "40px" }}>🌧️</span>,
  Snow: () => <span style={{ fontSize: "40px" }}>❄️</span>,
  Thunder: () => <span style={{ fontSize: "40px" }}>⚡</span>,
  Mist: () => <span style={{ fontSize: "40px" }}>🌫️</span>,
  Pin: () => <span style={{ fontSize: "24px", position:"absolute", top:"-10px", left:"50%", transform:"translateX(-50%)", zIndex:10 }}>📌</span>,
};

const FlightDashboard = () => {
  // --- STATE ---
  const [origin, setOrigin] = useState("TUN"); // "TUN" par défaut (3 lettres, parfait pour le backend)
  const [city, setCity] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  
  const [periodWeather, setPeriodWeather] = useState([]);
  const [flightList, setFlightList] = useState([]);
  const [selectedWeather, setSelectedWeather] = useState(null);

  const [view, setView] = useState("search"); 
  const [loading, setLoading] = useState(false);
  const [loadingFlights, setLoadingFlights] = useState(false);

  // --- LOGIC METEO ---
  const handleSearch = async () => {
    if (!city || !start || !end) {
      alert("Veuillez remplir tous les champs.");
      return;
    }
    setLoading(true);
    try {
      const res = await getWeatherPeriod(city, start, end);
      // ... (Logique météo inchangée) ...
      const uniqueDays = [];
      const seenDates = new Set();
      res.data.forEach((item) => {
        const dateOnly = item.date.substring(0, 10);
        if (!seenDates.has(dateOnly)) {
          seenDates.add(dateOnly);
          uniqueDays.push({ ...item, date: dateOnly });
        }
      });
      setPeriodWeather(uniqueDays);
      setView("dashboard");
    } catch (err) {
      console.error(err);
      alert("Erreur météo.");
    } finally {
      setLoading(false);
    }
  };

  // --- LOGIC RECHERCHE VOLS (Connecté au Backend Java) ---
  const handleTicketClick = async () => {
    // 1. Validation Frontend avant d'appeler le backend
    // Ton backend rejette si ce n'est pas 3 lettres.
    // On prend les 3 premiers caractères et on met en majuscule (ex: "Paris" -> "PAR")
    const fromCode = origin.trim().substring(0, 3).toUpperCase();
    const toCode = city.trim().substring(0, 3).toUpperCase();

    if (fromCode.length !== 3 || toCode.length !== 3) {
      alert("Pour la recherche de vols, veuillez utiliser des codes IATA (ex: TUN, PAR, DXB).");
      return;
    }

    setLoadingFlights(true);
    try {
      // 2. Appel API vers Spring Boot
      console.log(`Recherche vols de ${fromCode} vers ${toCode}...`);
      const res = await searchFlights(fromCode, toCode);
      
      // 3. Gestion de la réponse (200 OK ou 204 No Content)
      if (res.status === 204 || !res.data || res.data.length === 0) {
        setFlightList([]); // Aucun vol
      } else {
        setFlightList(res.data); // Liste des vols reçue du backend
      }
      
      setView("flights");
    } catch (err) {
      console.error("Erreur API Vols:", err);
      alert("Impossible de charger les vols. Vérifiez que le backend tourne.");
    } finally {
      setLoadingFlights(false);
    }
  };

  const resetSearch = () => {
    setView("search");
    setPeriodWeather([]);
    setFlightList([]);
  };

  const backToDashboard = () => {
    setView("dashboard");
  };

  const getWeatherIcon = (data) => {
    const desc = data.description ? data.description.toLowerCase() : "";
    if (desc.includes("thunder") || desc.includes("storm")) return <Icons.Thunder />;
    if (desc.includes("snow") || desc.includes("sleet")) return <Icons.Snow />;
    if (desc.includes("rain") || desc.includes("drizzle")) return <Icons.Rain />;
    if (desc.includes("mist") || desc.includes("fog")) return <Icons.Mist />;
    if (desc.includes("cloud") || desc.includes("overcast")) return <Icons.Cloud />;
    if (desc.includes("clear") || desc.includes("sun")) return <Icons.Sun />;
    if (data.temperature > 25) return <Icons.Sun />;
    return <Icons.Cloud />;
  };

  // --- RENDER ---
  return (
    <div className="app-container">
      <style>{`
        /* ... Tes styles existants (inchangés) ... */
        .app-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #E0F7FA 0%, #E8F5E9 100%);
          font-family: 'Poppins', sans-serif;
          color: #37474F;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
          position: relative;
        }
        .neumorph-card {
          background: #EAF6F6;
          border-radius: 20px;
          box-shadow: 9px 9px 18px #c8d9d9, -9px -9px 18px #ffffff;
          border: 1px solid rgba(255,255,255,0.6);
          transition: transform 0.3s ease;
        }
        .neumorph-card:hover { transform: translateY(-5px); }
        .neumorph-btn {
          border: none;
          border-radius: 50px;
          background: linear-gradient(145deg, #2ecab6, #27aa99);
          box-shadow: 5px 5px 10px #b8c9c9, -5px -5px 10px #ffffff;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr 350px;
          grid-template-rows: 300px 180px;
          gap: 25px;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding-bottom: 40px;
        }
        .flights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); /* Cartes un peu plus larges */
          gap: 25px;
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        /* Styles Modale & Weather (inchangés) */
        .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.4); backdrop-filter: blur(5px); display: flex; justify-content: center; align-items: center; z-index: 1000; animation: fadeIn 0.3s ease; }
        .modal-content { background: #E0F7FA; padding: 40px 30px; border-radius: 30px; width: 90%; max-width: 450px; text-align: center; position: relative; box-shadow: 0 20px 60px rgba(0,0,0,0.3); border: 2px solid white; animation: slideUp 0.3s ease; }
        .modal-close { position: absolute; top: 15px; right: 15px; background: #FFCDD2; color: #C62828; border: none; border-radius: 50%; width: 35px; height: 35px; font-weight: bold; cursor: pointer; }
        .weather-detail-row { display: flex; justify-content: space-around; margin-top: 20px; padding-bottom: 20px; border-bottom: 1px dashed #B0BEC5; }
        .advice-box { background: white; margin-top: 20px; padding: 15px; border-radius: 15px; text-align: left; border-left: 5px solid #009688; }
        .quote-box { margin-top: 20px; font-style: italic; color: #546E7A; background: rgba(255,255,255,0.5); padding: 10px; border-radius: 10px; }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); } to { transform: translateY(0); } }

        @media (max-width: 1024px) { .dashboard-grid { grid-template-columns: 1fr 1fr; grid-template-rows: auto; } .ticket-card { grid-column: 1 / 2; } .image-card { grid-column: 2 / 3; height: 300px; } .weather-card { grid-column: 1 / 3; height: auto; max-height: 400px; } .map-widget { grid-column: 1 / 3; } }
        @media (max-width: 768px) { .dashboard-grid { display: flex; flex-direction: column; } }
      `}</style>

      <nav style={styles.navbar}>
        <div style={styles.logo}>TravelBuddy 🌍</div>
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Accueil</Link>
          <Link to="/map" style={styles.link}>Live Map</Link>
        </div>
      </nav>

      <div style={styles.mainContent}>
        
        {/* VUE 1: RECHERCHE */}
        {view === "search" && (
          <SearchForm 
            origin={origin} setOrigin={setOrigin}
            city={city} setCity={setCity}
            start={start} setStart={setStart}
            end={end} setEnd={setEnd}
            onSearch={handleSearch}
            loading={loading}
          />
        )}

        {/* VUE 2: DASHBOARD */}
        {view === "dashboard" && (
          <div style={{width: '100%', padding: '20px'}}>
            <button onClick={resetSearch} style={styles.backButton}>← Nouvelle recherche</button>
            
            <div className="dashboard-grid">
              {/* TICKET (C'est ici qu'on clique) */}
              <div className="neumorph-card ticket-card" style={{...styles.card, ...styles.ticketCard, cursor: 'pointer', position:'relative'}} onClick={handleTicketClick}>
                <Icons.Pin />
                <div style={styles.ticketHeader}>
                  <span style={{fontWeight: 'bold', color:'#00796B'}}>BOARDING PASS</span>
                  <span style={{fontSize:'0.8rem', background:'#B2DFDB', padding:'2px 8px', borderRadius:'4px'}}>Click Here</span>
                </div>
                <div style={styles.ticketRoute}>
                  {/* On affiche les codes tronqués pour faire joli */}
                  <div style={styles.airportCode}>{origin.substring(0,3).toUpperCase()}</div>
                  <div style={styles.planePath}>✈️</div>
                  <div style={styles.airportCode}>{city.substring(0,3).toUpperCase()}</div>
                </div>
                <div style={styles.ticketDetails}>
                   <div><span style={styles.detailLabel}>DATE</span><br/><strong>{start}</strong></div>
                   <div><span style={styles.detailLabel}>CLASS</span><br/><strong>Economy</strong></div>
                </div>
                <div style={{marginTop:'auto', textAlign:'center', color:'#009688', fontSize:'0.9rem', fontWeight:'bold'}}>
                   {loadingFlights ? "Recherche en cours..." : "Voir les vols disponibles →"}
                </div>
              </div>

              {/* IMAGE */}
              <div className="neumorph-card image-card" style={{...styles.card, ...styles.imageCard}}>
                 <div style={{position:'absolute', top:'10px', right:'10px', fontSize:'30px', zIndex:10, transform:'rotate(15deg)'}}>📸</div>
                 <img src={`https://source.unsplash.com/1600x900/?${city},travel`} alt="City" style={styles.bgImage} onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800'} />
                 <div style={styles.imageOverlay}><h2 style={{fontSize: '2.5rem'}}>{city.toUpperCase()}</h2></div>
              </div>

              {/* MAP */}
              <div className="neumorph-card map-widget" style={{...styles.card, ...styles.mapWidget}}>
                 <div><h3 style={{margin:0, color:'#00695C'}}>Live Tracker</h3><span style={{fontSize:'0.8rem', opacity:0.7}}>Suivez le trafic</span></div>
                 <Link to="/map" className="neumorph-btn" style={{padding:'10px 20px', textDecoration:'none', fontSize:'0.9rem'}}>Ouvrir Map 🗺️</Link>
              </div>

              {/* METEO */}
              <div className="neumorph-card weather-card" style={{...styles.card, ...styles.weatherCard}}>
                <h3 style={{color: 'white', borderBottom:'1px solid rgba(255,255,255,0.3)', paddingBottom:'10px'}}>Météo</h3>
                <div style={styles.weatherScroll}>
                  {periodWeather.map((d, i) => (
                    <div key={i} style={styles.weatherRow} onClick={() => setSelectedWeather(d)}>
                      <div style={{fontWeight: 'bold', width:'90px'}}>{d.date}</div>
                      <div style={{fontSize: '1.5rem'}}>{getWeatherIcon(d)}</div>
                      <div style={{fontWeight: 'bold'}}>{d.temperature}°</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VUE 3: LISTE DES VOLS (Résultat Backend) */}
        {view === "flights" && (
          <div style={{width: '100%', padding: '20px'}}>
             <button onClick={backToDashboard} style={styles.backButton}>← Retour au Dashboard</button>
             <h2 style={{textAlign:'center', color:'#00796B', marginBottom:'30px'}}>
               Vols de {origin.toUpperCase()} vers {city.toUpperCase()}
             </h2>
             
             <div className="flights-grid">
               {flightList.length > 0 ? flightList.map((flight, i) => (
                 <div key={i} className="neumorph-card" style={{padding:'25px', display:'flex', flexDirection:'column', gap:'15px', position:'relative'}}>
                    {/* Logo Compagnie (Simulé) */}
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                       <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                         <span style={{fontSize:'1.5rem'}}>✈️</span>
                         {/* Remplace flight.airline par le bon champ de ton modèle Java Vol */}
                         <span style={{fontWeight:'bold', fontSize:'1.2rem', color:'#37474F'}}>{flight.airline || "Compagnie"}</span>
                       </div>
                       <div style={{background:'#B2DFDB', padding:'5px 15px', borderRadius:'20px', fontWeight:'bold', color:'#00695C'}}>
                         {flight.price ? `${flight.price} €` : "Prix N/A"}
                       </div>
                    </div>

                    {/* Trajet */}
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', color:'#546E7A', padding:'10px 0', borderTop:'1px dashed #CFD8DC', borderBottom:'1px dashed #CFD8DC'}}>
                       <div style={{textAlign:'left'}}>
                         <div style={{fontSize:'1.4rem', fontWeight:'bold', color:'#263238'}}>
                            {/* Formatage de l'heure si dispo, sinon valeur par défaut */}
                            {flight.departureTime ? flight.departureTime.substring(0, 5) : "10:00"}
                         </div>
                         <div style={{fontSize:'0.9rem', fontWeight:'600'}}>{origin.substring(0,3).toUpperCase()}</div>
                       </div>
                       
                       <div style={{flex:1, textAlign:'center', position:'relative'}}>
                          <div style={{fontSize:'0.8rem', color:'#90A4AE', marginBottom:'-5px'}}>
                             {flight.duration ? flight.duration : "Direct"}
                          </div>
                          <div style={{color:'#B0BEC5'}}>-----------✈️-----------</div>
                       </div>

                       <div style={{textAlign:'right'}}>
                         <div style={{fontSize:'1.4rem', fontWeight:'bold', color:'#263238'}}>
                            {flight.arrivalTime ? flight.arrivalTime.substring(0, 5) : "14:00"}
                         </div>
                         <div style={{fontSize:'0.9rem', fontWeight:'600'}}>{city.substring(0,3).toUpperCase()}</div>
                       </div>
                    </div>

                    <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#78909C'}}>
                       <span>Vol n°: {flight.flightNumber || "TB-" + (100+i)}</span>
                       <span>Classe Eco</span>
                    </div>

                    <button className="neumorph-btn" style={{padding:'12px', marginTop:'5px', width:'100%'}}>
                      Réserver ce vol
                    </button>
                 </div>
               )) : (
                 <div style={{textAlign:'center', gridColumn:'1/-1', padding:'60px', color:'#78909C', background:'rgba(255,255,255,0.5)', borderRadius:'20px'}}>
                    <div style={{fontSize:'3rem', marginBottom:'10px'}}>😢</div>
                    <h3>Aucun vol trouvé pour ces dates/destinations.</h3>
                    <p>Essayez d'utiliser des codes IATA (ex: TUN, PAR, LHR) ou changez les dates.</p>
                 </div>
               )}
             </div>
          </div>
        )}

        {/* MODALE METEO */}
        {selectedWeather && (
          <div className="modal-overlay" onClick={() => setSelectedWeather(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedWeather(null)}>✕</button>
              <h2 style={{color: '#00796B', margin: '0 0 5px 0'}}>Météo du Jour</h2>
              <h4 style={{color: '#546E7A', margin: '0 0 15px 0'}}>{selectedWeather.date}</h4>
              <div style={{fontSize: '4rem', lineHeight: '1'}}>{getWeatherIcon(selectedWeather)}</div>
              <div style={{fontSize: '3rem', fontWeight: '800', color: '#37474F'}}>{selectedWeather.temperature}°C</div>
              <div style={{fontSize: '1.2rem', color: '#009688', margin: '10px 0'}}>{selectedWeather.description || "Ciel dégagé"}</div>
              <div className="weather-detail-row">
                <div><span>💧</span> <strong>{selectedWeather.humidity ? `${selectedWeather.humidity}%` : "N/A"}</strong></div>
                <div><span>💨</span> <strong>{selectedWeather.wind ? `${selectedWeather.wind} km/h` : "N/A"}</strong></div>
              </div>
              {selectedWeather.advice && <div className="advice-box"><strong>💡 Conseil :</strong> {selectedWeather.advice}</div>}
              {selectedWeather.quote && <div className="quote-box">❝ {selectedWeather.quote} ❞</div>}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// Styles... (identiques)
const styles = {
  navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 50px", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 4px 15px rgba(0,0,0,0.05)" },
  logo: { fontSize: "1.5rem", fontWeight: "bold", color: "#00897B" },
  navLinks: { display: "flex", gap: "20px" },
  link: { textDecoration: "none", color: "#37474F", fontWeight: "600" },
  mainContent: { flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" },
  backButton: { marginBottom: "20px", background: "none", border: "none", color: "#00796B", fontWeight: "bold", cursor: "pointer", fontSize: "1.1rem" },
  card: { padding: "25px", overflow:'hidden' },
  ticketCard: { gridColumn: "1 / 2", gridRow: "1 / 2", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fff" },
  ticketHeader: { display: "flex", justifyContent: "space-between", borderBottom: "2px dashed #B2DFDB", paddingBottom: "10px" },
  ticketRoute: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "2rem", fontWeight: "bold", color: "#263238" },
  ticketDetails: { display: "flex", justifyContent: "space-between", fontSize: "0.9rem" },
  detailLabel: { fontSize: "0.7rem", color: "#90A4AE", fontWeight: "bold" },
  imageCard: { gridColumn: "2 / 3", gridRow: "1 / 3", padding: 0, position: "relative" },
  bgImage: { width: "100%", height: "100%", objectFit: "cover" },
  imageOverlay: { position: "absolute", bottom: 0, width: "100%", background: "linear-gradient(transparent, rgba(0,0,0,0.7))", color: "white", padding: "30px" },
  mapWidget: { gridColumn: "1 / 2", gridRow: "2 / 3", display: "flex", alignItems: "center", justifyContent: "space-between" },
  weatherCard: { gridColumn: "3 / 4", gridRow: "1 / 3", background: "linear-gradient(180deg, #4DB6AC 0%, #00796B 100%)", color: "white", display: "flex", flexDirection: "column" },
  weatherScroll: { marginTop: "15px", overflowY: "auto", flex: 1, paddingRight: "5px" },
  weatherRow: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.15)", marginBottom: "10px", padding: "12px", borderRadius: "12px", backdropFilter: "blur(4px)", cursor: "pointer", transition: "background 0.2s" },
};

export default FlightDashboard;