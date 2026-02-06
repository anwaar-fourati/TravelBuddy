// src/main/java/com/travelbuddy/travelbuddy/controller/FavoriVolController.java
package com.travelbuddy.travelbuddy.controller;

import com.travelbuddy.travelbuddy.entity.FavoriVol;
import com.travelbuddy.travelbuddy.repository.FavoriVolRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins = "*")
public class FavoriVolController {

    @Autowired
    private FavoriVolRepository favoriVolRepository;

    // Ajouter ou supprimer (toggle)
    @PostMapping("/toggle")
    public ResponseEntity<String> toggleFavorite(@RequestBody FavoriVol favoriVol) {
        List<FavoriVol> existing = favoriVolRepository.findByUserId(favoriVol.getUserId())
                .stream()
                .filter(f -> f.getFlightNumber().equals(favoriVol.getFlightNumber()) &&
                        f.getFrom().equals(favoriVol.getFrom()) &&
                        f.getTo().equals(favoriVol.getTo()))
                .toList();

        if (!existing.isEmpty()) {
            favoriVolRepository.delete(existing.get(0));
            return ResponseEntity.ok("removed");
        } else {
            favoriVolRepository.save(favoriVol);
            return ResponseEntity.ok("added");
        }
    }

    // Lister les favoris d’un user
    @GetMapping("/user/{userId}")
    public List<FavoriVol> getUserFavorites(@PathVariable String userId) {
        return favoriVolRepository.findByUserId(userId);
    }
}