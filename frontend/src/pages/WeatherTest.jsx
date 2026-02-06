import React, { useState } from "react";
import { getWeather, getWeatherPeriod } from "../services/api"; // adapte le path selon ton projet

const WeatherTest = () => {
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [weather, setWeather] = useState(null);
  const [periodWeather, setPeriodWeather] = useState([]);

  const handleSingleWeather = async () => {
    try {
      const res = await getWeather(city, date);
      setWeather(res.data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'appel API !");
    }
  };

  const handlePeriodWeather = async () => {
    try {
      const res = await getWeatherPeriod(city, start, end);
      setPeriodWeather(res.data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'appel API !");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Test API Weather 🌤️</h1>

      <div style={{ border: "1px solid #ccc", padding: "15px", margin: "15px 0" }}>
        <h2>Météo d’un seul jour</h2>

        <input
          type="text"
          placeholder="Ville (ex: Paris)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <br /><br />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <br /><br />

        <button onClick={handleSingleWeather}>Tester API /weather</button>

        {weather && (
          <div style={{ marginTop: "15px", background: "#eee", padding: "10px" }}>
            <p><strong>Ville :</strong> {weather.city}</p>
            <p><strong>Date :</strong> {weather.date}</p>
            <p><strong>Température :</strong> {weather.temperature}°C</p>
            <p><strong>Description :</strong> {weather.description}</p>
            <p><strong>Conseil :</strong> {weather.advice}</p>
            <p><strong>Citation :</strong> {weather.quote}</p>
          </div>
        )}
      </div>

      <div style={{ border: "1px solid #ccc", padding: "15px" }}>
        <h2>Météo sur une période</h2>

        <input
          type="date"
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />
        <br /><br />

        <input
          type="date"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
        />
        <br /><br />

        <button onClick={handlePeriodWeather}>Tester API /weather/period</button>

        {periodWeather.length > 0 && (
          <div style={{ marginTop: "15px" }}>
            <h3>Résultats :</h3>
            {periodWeather.map((d, i) => (
              <div key={i} style={{ background: "#eef", padding: "8px", marginBottom: "10px" }}>
                <p><strong>Date :</strong> {d.date}</p>
                <p><strong>Température :</strong> {d.temperature}°C</p>
                <p><strong>Description :</strong> {d.description}</p>
                <p><strong>Conseil :</strong> {d.advice}</p>
                <p><strong>Citation :</strong> {d.quote}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherTest;
