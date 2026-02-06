// src/main/java/com/travelbuddy/travelbuddy/serviceImpl/VolServiceImpl.java
package com.travelbuddy.travelbuddy.serviceImpl;

import com.travelbuddy.travelbuddy.entity.FavoriVol;
import com.travelbuddy.travelbuddy.model.Vol;
import com.travelbuddy.travelbuddy.repository.FavoriVolRepository;
import com.travelbuddy.travelbuddy.service.VolService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VolServiceImpl implements VolService {

    @Autowired
    private FavoriVolRepository favoriVolRepository;

    @Override
    public List<Vol> searchFlights(String from, String to, String date) {
        // Cette méthode n’est plus utilisée car on passe directement par VolExternalService
        // On la laisse vide ou on la supprime plus tard
        return List.of();
    }

    @Override
    public FavoriVol addFavorite(Vol vol, String userId) {
        // On crée l’objet FavoriVol avec les bons champs
        FavoriVol favori = new FavoriVol();
        favori.setUserId(userId);
        favori.setFlightNumber(vol.getFlightNumber());
        favori.setCompany(vol.getCompany());
        favori.setFrom(vol.getFrom());
        favori.setTo(vol.getTo());
        favori.setDepartureTime(vol.getDepartureTime());

        return favoriVolRepository.save(favori);
    }

    @Override
    public List<FavoriVol> listFavorites(String userId) {
        if (userId == null || userId.isEmpty()) {
            return favoriVolRepository.findAll();
        }
        return favoriVolRepository.findByUserId(userId);
    }

    @Override
    public boolean deleteFavorite(String id) {
        if (favoriVolRepository.existsById(id)) {
            favoriVolRepository.deleteById(id);
            return true;
        }
        return false;
    }
}