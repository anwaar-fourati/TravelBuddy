package com.travelbuddy.travelbuddy.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class LiveMapController {

    private final RestTemplate restTemplate = new RestTemplate();

    private List<Map<String, Object>> cache = new ArrayList<>();
    private long lastUpdate = 0;

    // Cache de 35 secondes → 100% safe avec le rate-limit gratuit d'OpenSky
    private static final long CACHE_DURATION = 35_000L;
    private static final int MAX_AIRCRAFT = 9000;

    @GetMapping("/live-flights")
    public List<Map<String, Object>> getLiveFlights() {
        long now = System.currentTimeMillis();

        // Retourner le cache si valide
        if (now - lastUpdate < CACHE_DURATION && !cache.isEmpty()) {
            System.out.println("CACHE → " + cache.size() + " avions (rafraîchi il y a " + (now - lastUpdate) / 1000 + "s)");
            return cache;
        }

        // Premier appel ou après rate-limit
        if (cache.isEmpty()) {
            System.out.println("Premier chargement ou rate-limit → tentative de connexion à OpenSky...");
        }

        try {
            String url = "https://hiba-api-client:XcfMV3B1j9ZNjQBQNj9jGuiy4P8TyZd9@opensky-network.org/api/states/all";
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);

            if (response != null && response.containsKey("states")) {
                @SuppressWarnings("unchecked")
                List<List<Object>> states = (List<List<Object>>) response.get("states");

                List<Map<String, Object>> flights = new ArrayList<>();

                for (List<Object> s : states) {
                    if (s == null || s.size() < 17) continue;

                    Double latitude = safeDouble(s.get(6));   // latitude
                    Double longitude = safeDouble(s.get(5));  // longitude

                    // Filtre strict : on veut uniquement les avions en vol avec position valide
                    if (latitude == null || longitude == null) continue;
                    if (Boolean.TRUE.equals(s.get(8))) continue; // onGround = true → on ignore

                    Double altitude = safeDouble(s.get(7));
                    Double velocity = safeDouble(s.get(9));   // en m/s
                    Double heading = safeDouble(s.get(10));

                    Map<String, Object> flight = new HashMap<>();
                    flight.put("callsign", cleanCallsign(s.get(1)));
                    flight.put("country", orEmpty(s.get(2)));
                    flight.put("lat", round(latitude, 6));
                    flight.put("lon", round(longitude, 6));
                    flight.put("altitude", altitude != null ? Math.round(altitude) : null);
                    flight.put("speed", velocity != null ? Math.round(velocity * 3.6) : null); // m/s → km/h
                    flight.put("heading", heading != null ? Math.round(heading) : null);

                    flights.add(flight);
                }

                // Limite raisonnable pour ne pas exploser le front
                cache = flights.size() > MAX_AIRCRAFT ? flights.subList(0, MAX_AIRCRAFT) : flights;
                lastUpdate = now;

                System.out.println("SUCCÈS OPENSKY → " + cache.size() + " avions chargés ! Prochaine mise à jour dans 35s");
            }

        } catch (Exception e) {
            // Gestion propre du rate-limit 429
            if (e.getMessage() != null && e.getMessage().contains("429")) {
                System.out.println("Rate-limit OpenSky (429) → on garde le cache actuel (" + cache.size() + " avions)");
            } else {
                System.err.println("Erreur lors de la récupération des vols OpenSky :");
                e.printStackTrace();
            }
            // On ne vide PAS le cache en cas d'erreur → on garde les anciennes données
        }

        return cache;
    }

    // Méthode ultra-robuste qui ne plante JAMAIS
    private Double safeDouble(Object o) {
        if (o == null) return null;
        if (o instanceof Number number) {
            return number.doubleValue();
        }
        try {
            String str = o.toString().trim();
            if (str.isEmpty() || "null".equalsIgnoreCase(str)) return null;
            return Double.parseDouble(str);
        } catch (Exception e) {
            return null;
        }
    }

    private String orEmpty(Object o) {
        return o != null ? o.toString().trim() : "";
    }

    private String cleanCallsign(Object o) {
        if (o == null) return "N/A";
        return o.toString().trim().replaceAll("\\s+", "");
    }

    private double round(double value, int places) {
        double scale = Math.pow(10, places);
        return Math.round(value * scale) / scale;
    }
}