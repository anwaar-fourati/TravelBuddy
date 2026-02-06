package com.travelbuddy.travelbuddy.repository;

import com.travelbuddy.travelbuddy.model.FavoritePlace;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface FavoritePlaceRepository extends MongoRepository<FavoritePlace, String> {
    List<FavoritePlace> findByUserId(String userId);
    Optional<FavoritePlace> findByUserIdAndPlaceId(String userId, String placeId);
}
