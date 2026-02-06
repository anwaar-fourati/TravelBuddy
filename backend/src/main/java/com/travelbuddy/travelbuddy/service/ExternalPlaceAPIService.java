// ExternalPlaceAPIService.java (Version Finale et Robuste avec l'approche en 2 étapes)
package com.travelbuddy.travelbuddy.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.travelbuddy.travelbuddy.dto.PlaceResultDto;
import lombok.RequiredArgsConstructor;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ExternalPlaceAPIService {

    private static final String GEOAPIFY_KEY = "91aa13b8ae6b41dbb04aa17d25547f51";
    private static final String GOOGLE_API_KEY = "AIzaSyAy_T0CC4t-rGb7JzG8SEunXwUOkh2w_Ys";

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    private static final ParameterizedTypeReference<Map<String, Object>> MAP_TYPE = new ParameterizedTypeReference<>() {};

    public List<PlaceResultDto> searchPlaces(String city, String category) {
        try {
            double[] coords = getCityCenter(city);
            if (coords[0] == 0) throw new RuntimeException("Ville non trouvée");

            String url = "https://api.geoapify.com/v2/places" +
                    "?categories=" + category +
                    "&filter=circle:" + coords[1] + "," + coords[0] + ",10000" +
                    "&limit=30" +
                    "&bias=proximity:" + coords[1] + "," + coords[0] +
                    "&apiKey=" + GEOAPIFY_KEY;

            Map<String, Object> body = restTemplate.exchange(url, HttpMethod.GET, null, MAP_TYPE).getBody();
            if (body == null || !body.containsKey("features")) return List.of();

            return ((List<?>) body.get("features")).stream()
                    .map(feature -> {
                        Map<String, Object> p = (Map<String, Object>) ((Map<?, ?>) feature).get("properties");
                        PlaceResultDto dto = new PlaceResultDto();
                        dto.setPlaceId(p.get("place_id").toString());
                        dto.setName((String) p.get("name"));
                        dto.setAddress((String) p.get("formatted"));
                        dto.setLat(getDouble(p.get("lat")));
                        dto.setLon(getDouble(p.get("lon")));
                        dto.setCategory(category);
                        dto.setCity(city.toLowerCase());
                        enrichWithGoogleData(dto);
                        return dto;
                    })
                    .filter(Objects::nonNull)
                    .toList();
        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de la recherche de lieux : " + e.getMessage());
        }
    }

    private void enrichWithGoogleData(PlaceResultDto dto) {
        if (dto.getName() == null || dto.getName().isBlank() || dto.getAddress() == null) {
            return;
        }

        try {
            // --- Utilisation de l'API Geoapify pour les détails du lieu ---
            String placeId = dto.getPlaceId(); // Le Place ID est déjà fourni par la recherche initiale Geoapify

            if (placeId == null || placeId.isBlank()) {
                System.out.println("[INFO] Aucun Place ID Geoapify disponible pour " + dto.getName());
                return;
            }

            String geoapifyDetailsUrl = "https://api.geoapify.com/v2/place-details?id=" + placeId + "&apiKey=" + GEOAPIFY_KEY;
            System.out.println("[DEBUG] URL Geoapify Place Details : " + geoapifyDetailsUrl);

            ResponseEntity<String> resp = restTemplate.exchange(geoapifyDetailsUrl, HttpMethod.GET, null, String.class);
            JsonNode root = objectMapper.readTree(resp.getBody());

            if (root.has("features") && root.path("features").isArray() && !root.path("features").isEmpty()) {
                JsonNode properties = root.path("features").get(0).path("properties");
                System.out.println("[SUCCESS] Détails trouvés via Geoapify pour : " + dto.getName());

                // Remplir le DTO avec les données riches de Geoapify
                dto.setPhone(properties.path("datasource").path("raw").path("contact:phone").asText(null));
                dto.setWebsiteUri(properties.path("datasource").path("raw").path("website").asText(null));

                // Gestion des photos (Geoapify peut nécessiter une API de photos séparée ou des références)
                // Pour l'instant, nous allons laisser cela vide ou chercher une source simple.
                // Si Geoapify a un champ spécifique pour les URL de photos, il faudra l'adapter ici.
                // Par exemple: properties.path("photo_url").asText(null);

                // Gestion des notes (si Geoapify fournit des notes/avis)
                // Par exemple: dto.setRating(properties.path("rating").asDouble(0));

                // Gestion des horaires d'ouverture
                JsonNode openingHoursNode = properties.path("opening_hours");
                if (!openingHoursNode.isMissingNode() && openingHoursNode.isTextual()) {
                    dto.setOpeningHours(openingHoursNode.asText());
                }

            } else {
                System.err.println("[ERREUR Geoapify Place Details] Aucune fonctionnalité trouvée. Statut/Message : " + root.toPrettyString());
            }

        } catch (Exception e) {
            System.err.println("[ERREUR CRITIQUE] Exception lors de l'enrichissement Geoapify pour " + dto.getName() + ": " + e.getMessage());
        }
    }

    private String findGooglePlaceId(PlaceResultDto dto) {
        try {
            String fullQueryText = dto.getName() + ", " + dto.getCity();
            String query = URLEncoder.encode(fullQueryText, StandardCharsets.UTF_8);

            String findPlaceUrl = "https://maps.googleapis.com/maps/api/place/findplacefromtext/json" +
                    "?input=" + query +
                    "&inputtype=textquery" +
                    "&fields=place_id" + // On ne demande QUE le place_id
                    "&locationbias=circle:2000@" + dto.getLat() + "," + dto.getLon() +
                    "&key=" + GOOGLE_API_KEY;

            System.out.println("[DEBUG] URL Find Place ID : " + findPlaceUrl);

            Map<String, Object> body = restTemplate.exchange(findPlaceUrl, HttpMethod.GET, null, MAP_TYPE).getBody();

            if (body != null && "OK".equals(body.get("status"))) {
                List<?> candidates = (List<?>) body.get("candidates");
                if (candidates != null && !candidates.isEmpty()) {
                    Map<?, ?> place = (Map<?, ?>) candidates.get(0);
                    return (String) place.get("place_id");
                }
            }
        } catch (Exception e) {
            System.err.println("[ERREUR Find Place ID] Exception : " + e.getMessage());
        }
        return null;
    }



    public double convertCurrency(double amount, String from, String to) {
        if (from.equalsIgnoreCase(to)) return amount;
        String url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/" + from.toLowerCase() + ".json";
        try {
            Map<String, Object> data = restTemplate.exchange(url, HttpMethod.GET, null, MAP_TYPE).getBody();
            if (data != null && data.containsKey(from.toLowerCase())) {
                Map<String, Double> rates = (Map<String, Double>) data.get(from.toLowerCase());
                Double rate = rates.get(to.toLowerCase());
                if (rate != null) return Math.round(amount * rate * 100.0) / 100.0;
            }
        } catch (Exception ignored) {}
        return amount;
    }
    private double[] getCityCenter(String city) {
        String url = "https://api.geoapify.com/v1/geocode/search?text=" + URLEncoder.encode(city , StandardCharsets.UTF_8) + "&limit=1&apiKey=" + GEOAPIFY_KEY;
        try {
            Map<String, Object> body = restTemplate.exchange(url, HttpMethod.GET, null, MAP_TYPE).getBody();
            if (body != null && body.containsKey("features") && !((List<?>) body.get("features")).isEmpty()) {
                Map<?, ?> props = (Map<?, ?>) ((Map<?, ?>) ((List<?>) body.get("features")).get(0)).get("properties");
                return new double[]{getDouble(props.get("lat")), getDouble(props.get("lon"))};
            }
        } catch (Exception ignored) {}
        return new double[]{36.8065, 10.1815};
    }
    private double getDouble(Object o) { return o instanceof Number n ? n.doubleValue() : 0.0; }
    private int getInt(Object o) { return o instanceof Number n ? n.intValue() : 0; }
}