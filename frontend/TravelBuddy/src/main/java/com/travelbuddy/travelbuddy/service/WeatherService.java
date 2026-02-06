package com.travelbuddy.travelbuddy.service;

import com.travelbuddy.travelbuddy.model.DailyForecast;
import com.travelbuddy.travelbuddy.model.Weather;
import com.travelbuddy.travelbuddy.Repository.WeatherRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Iterator;
import java.util.Optional;

@Service
public class WeatherService {

    private final WeatherRepository repository;
    private final WebClient webClient;
    private final ObjectMapper mapper = new ObjectMapper();

    @Value("${openweather.api.key}")
    private String apiKey;

    public WeatherService(WeatherRepository repository) {
        this.repository = repository;
        this.webClient = WebClient.create("https://api.openweathermap.org/data/2.5");
    }

    // --- Méthode pour récupérer la météo d'une ville pour une date précise ---
    public Weather getWeather(String city, String date) {
        Optional<Weather> maybe = repository.findByCityAndDate(city, date);
        if (maybe.isPresent()) {
            return maybe.get();
        }

        try {
            String json = webClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/forecast")
                            .queryParam("q", city)
                            .queryParam("appid", apiKey)
                            .queryParam("units", "metric")
                            .build())
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            JsonNode root = mapper.readTree(json);
            JsonNode list = root.path("list");
            if (!list.isArray() || list.size() == 0) {
                return new Weather(city, date, 0.0,
                        "Données non disponibles",
                        "Pas de conseil disponible",
                        "Pas de citation disponible");
            }

            JsonNode chosen = null;
            Iterator<JsonNode> it = list.elements();
            while (it.hasNext()) {
                JsonNode entry = it.next();
                String dtTxt = entry.path("dt_txt").asText();
                if (dtTxt != null && dtTxt.startsWith(date)) {
                    chosen = entry;
                    break;
                }
            }
            if (chosen == null) chosen = list.get(0);

            String description = chosen.path("weather").get(0).path("description").asText();
            double temperature = chosen.path("main").path("temp").asDouble();

            String advice = generateAdvice(description, temperature);
            String quote = generateQuote(description);

            Weather w = new Weather(city, date, temperature, description, advice, quote);
            repository.save(w);
            return w;

        } catch (Exception e) {
            e.printStackTrace();
            return new Weather(city, date, 0.0,
                    "Erreur récupération météo",
                    "Pas de conseil disponible",
                    "Pas de citation disponible");
        }
    }

    // --- Méthode pour générer un conseil selon météo ---
    private String generateAdvice(String description, double temperature) {
        description = description.toLowerCase();
        if (description.contains("rain")) {
            return "Prends un parapluie 🌂";
        } else if (description.contains("snow") || temperature < 10) {
            return "Porte un manteau chaud 🧥";
        } else if (temperature > 25) {
            return "Mets des vêtements légers 👕";
        } else {
            return "Temps agréable 🙂";
        }
    }

    // --- Méthode pour générer une citation selon description ---
    private String generateQuote(String description) {
        description = description.toLowerCase();
        if (description.contains("rain")) {
            return "La pluie fait pousser les fleurs 🌧️";
        } else if (description.contains("cloud")) {
            return "Même derrière les nuages, le soleil brille ☁️";
        } else if (description.contains("snow")) {
            return "La neige transforme le monde en magie ❄️";
        } else {
            return "Souris au soleil, il te sourira aussi 🌞";
        }
    }

    // --- Méthodes CRUD ---
    public java.util.List<Weather> getAll() {
        return repository.findAll();
    }

    public Weather add(Weather w) {
        return repository.save(w);
    }

    public void delete(String id) {
        repository.deleteById(id);
    }

    // --- Méthode pour récupérer les prévisions sur une période ---
    public java.util.List<DailyForecast> getWeatherForPeriod(String city, String start, String end) {
        java.util.List<DailyForecast> forecasts = new java.util.ArrayList<>();
        try {
            String json = webClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/forecast")
                            .queryParam("q", city)
                            .queryParam("appid", apiKey)
                            .queryParam("units", "metric")
                            .build())
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            JsonNode root = mapper.readTree(json);
            JsonNode list = root.path("list");

            for (JsonNode entry : list) {
                String dtTxt = entry.path("dt_txt").asText();
                String dateOnly = dtTxt.substring(0, 10);

                if (dateOnly.compareTo(start) >= 0 && dateOnly.compareTo(end) <= 0) {
                    double temp = entry.path("main").path("temp").asDouble();
                    String desc = entry.path("weather").get(0).path("description").asText();

                    String advice = generateAdvice(desc, temp);
                    String quote = generateQuote(desc);

                    forecasts.add(new DailyForecast(dateOnly, temp, desc, advice, quote));
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
        return forecasts;
    }

}
