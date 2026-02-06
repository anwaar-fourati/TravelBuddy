package com.travelbuddy.travelbuddy.controller;

import com.travelbuddy.travelbuddy.dto.PlaceResultDto;
import com.travelbuddy.travelbuddy.model.FavoritePlace;
import com.travelbuddy.travelbuddy.repository.FavoritePlaceRepository;
import com.travelbuddy.travelbuddy.service.PlaceService;
import com.travelbuddy.travelbuddy.service.ExternalPlaceAPIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;

import java.util.List;

@RestController
@RequestMapping("/api/places")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Pour tester avec Postman / front
public class PlaceController {

    @Autowired
    private ExternalPlaceAPIService externalPlaceAPIService;

    private final PlaceService placeService;
    private final ExternalPlaceAPIService externalService;
    private final FavoritePlaceRepository favoritePlaceRepository;

    // 1. Recherche simple (sans sauvegarde)
    @GetMapping("/search")
    public List<PlaceResultDto> search(
            @RequestParam String city,
            @RequestParam String category) {
        return externalService.searchPlaces(city, category);
    }



    // --- NOUVEAUX ENDPOINTS POUR FAVORIS ---

    @PostMapping("/favorites/toggle")
    public ResponseEntity<Void> toggleFavoritePlace(@RequestBody PlaceResultDto placeDto, @RequestParam String userId) {
        placeService.toggleFavoritePlace(placeDto, userId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/favorites/{userId}")
    public List<FavoritePlace> getFavoritePlacesByUserId(@PathVariable String userId) {
        return placeService.getFavoritePlacesByUserId(userId);
    }


    @GetMapping("/convert")
    public double convert(@RequestParam double amount, @RequestParam String from, @RequestParam String to) {
        return externalService.convertCurrency(amount, from, to);
    }


}