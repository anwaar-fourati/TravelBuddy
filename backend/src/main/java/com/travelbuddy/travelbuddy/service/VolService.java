package com.travelbuddy.travelbuddy.service;

import com.travelbuddy.travelbuddy.entity.FavoriVol;
import com.travelbuddy.travelbuddy.model.Vol;
import java.util.List;

public interface VolService {
    List<Vol> searchFlights(String from, String to, String date);
    FavoriVol addFavorite(Vol vol, String userId);
    List<FavoriVol> listFavorites(String userId);
    boolean deleteFavorite(String id);
}
