package com.travelbuddy.travelbuddy.service;

import com.travelbuddy.travelbuddy.dto.PlaceResultDto;
import com.travelbuddy.travelbuddy.model.FavoritePlace;
import com.travelbuddy.travelbuddy.repository.FavoritePlaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
public class PlaceService {

    private final FavoritePlaceRepository favoritePlaceRepository;
    private final ExternalPlaceAPIService externalAPI; // si besoin plus tard



    public void toggleFavoritePlace(PlaceResultDto dto, String userId) {
        favoritePlaceRepository.findByUserIdAndPlaceId(userId, dto.getPlaceId()).ifPresentOrElse(
            favorite -> favoritePlaceRepository.deleteById(favorite.getId()),
            () -> {
                FavoritePlace newFavorite = new FavoritePlace();
                newFavorite.setUserId(userId);
                newFavorite.setCity(dto.getCity());
                newFavorite.setCategory(dto.getCategory());
                newFavorite.setPlaceId(dto.getPlaceId());
                newFavorite.setName(dto.getName());
                newFavorite.setAddress(dto.getAddress());
                newFavorite.setWebsite(dto.getWebsite());
                newFavorite.setPhone(dto.getPhone());
                newFavorite.setLat(dto.getLat());
                newFavorite.setLon(dto.getLon());
                favoritePlaceRepository.save(newFavorite);
            }
        );
    }

    public List<FavoritePlace> getFavoritePlacesByUserId(String userId) {
        return favoritePlaceRepository.findByUserId(userId);
    }
}