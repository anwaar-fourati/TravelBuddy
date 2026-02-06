// src/main/java/com/travelbuddy/travelbuddy/service/VolExternalService.java
package com.travelbuddy.travelbuddy.service;

import com.travelbuddy.travelbuddy.entity.FavoriVol;
import com.travelbuddy.travelbuddy.model.Vol;
import com.travelbuddy.travelbuddy.repository.FavoriVolRepository;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.Duration;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;

@Service
public class VolExternalService {

    private static final String API_KEY = "5fb3735a96e3e869bca18bea4e1d7ae5";
    private static final String BASE_URL = "http://api.aviationstack.com/v1/flights";

    @Autowired
    private FavoriVolRepository favoriVolRepository;

    private final RestTemplate restTemplate = new RestTemplate();

    public List<Vol> searchFlights(String from, String to, String userId) {
        String depIata = from.trim().toUpperCase();
        String arrIata = to.trim().toUpperCase();

        String url = UriComponentsBuilder.fromHttpUrl(BASE_URL)
                .queryParam("access_key", API_KEY)
                .queryParam("dep_iata", depIata)
                .queryParam("arr_iata", arrIata)
                .queryParam("limit", 100)
                .encode()
                .toUriString();

        try {
            String response = restTemplate.getForObject(url, String.class);
            System.out.println("=== Réponse aviationstack ===");
            System.out.println("URL: " + url);
            System.out.println("Réponse brute: " + (response != null ? response.substring(0, Math.min(response.length(), 500)) : "null"));
            System.out.println("===============================");

            if (response == null || response.isEmpty() || response.contains("\"data\":[]")) {
                return Collections.emptyList();
            }

            JSONObject json = new JSONObject(response);
            JSONArray data = json.getJSONArray("data");

            // Récupère les favoris de l'utilisateur
            List<FavoriVol> userFavorites = (userId != null && !userId.isEmpty())
                    ? favoriVolRepository.findByUserId(userId)
                    : Collections.emptyList();

            List<Vol> vols = new ArrayList<>();

            ;

            for (int i = 0; i < data.length(); i++) {
                JSONObject f = data.getJSONObject(i);

                Vol vol = new Vol();
                vol.setCompany(f.optJSONObject("airline") != null
                        ? f.getJSONObject("airline").optString("name", "Inconnu")
                        : "Inconnu");

                String flightNum = f.optString("flight_number",
                        f.optJSONObject("flight") != null
                                ? f.getJSONObject("flight").optString("iata", "N/A")
                                : "N/A");
                vol.setFlightNumber(flightNum);

                vol.setFrom(f.getJSONObject("departure").optString("iata", depIata));
                vol.setTo(f.getJSONObject("arrival").optString("iata", arrIata));
                vol.setDepartureTime(f.getJSONObject("departure").optString("scheduled"));
                vol.setArrivalTime(f.getJSONObject("arrival").optString("scheduled"));
                vol.setDuration(calculerDuree(vol.getDepartureTime(), vol.getArrivalTime()));
                vol.setDirect(true);
                vol.setDescription("Vol en temps réel");

                // Prix réaliste
                vol.setPrice(calculateRealisticPrice(depIata, arrIata));

                // Vérifie si en favori
                boolean isFavorite = userFavorites.stream().anyMatch(fav ->
                        fav.getFlightNumber() != null && fav.getFlightNumber().equals(flightNum) &&
                                fav.getFrom() != null && fav.getFrom().equals(vol.getFrom()) &&
                                fav.getTo() != null && fav.getTo().equals(vol.getTo())
                );
                vol.setFavorite(isFavorite);

                vols.add(vol);
            }

            System.out.println("Nombre de vols trouvés : " + vols.size());
            return vols;

        } catch (Exception e) {
            System.err.println("Erreur aviationstack : " + e.getMessage());
            e.printStackTrace();
            return Collections.emptyList();
        }
    }

    // PRIX RÉALISTE (compatible Java 17)
    private double calculateRealisticPrice(String from, String to) {
        Map<String, Double> basePrices = Map.ofEntries(
                Map.entry("CDG", 129.99),
                Map.entry("ORY", 119.99),
                Map.entry("LHR", 169.99),
                Map.entry("MAD", 99.99),
                Map.entry("FCO", 89.99),
                Map.entry("AMS", 139.99),
                Map.entry("FRA", 149.99),
                Map.entry("JFK", 449.99),
                Map.entry("DXB", 299.99),
                Map.entry("BKK", 649.99),
                Map.entry("IST", 189.99),
                Map.entry("CAI", 109.99),
                Map.entry("ALG", 89.99),
                Map.entry("CMN", 99.99)
        );

        double base = basePrices.getOrDefault(to.toUpperCase(), 179.99);
        return Math.round((base + Math.random() * 120) * 100.0) / 100.0;
    }

    // CALCUL DURÉE
    private String calculerDuree(String dep, String arr) {
        try {
            if (dep == null || arr == null) return "";
            ZonedDateTime d1 = ZonedDateTime.parse(dep);
            ZonedDateTime d2 = ZonedDateTime.parse(arr);
            long minutes = Duration.between(d1, d2).toMinutes();
            if (minutes <= 0) return "";
            long h = minutes / 60;
            long m = minutes % 60;
            return h + "h" + (m < 10 ? "0" : "") + m;
        } catch (Exception e) {
            return "";
        }
    }
}