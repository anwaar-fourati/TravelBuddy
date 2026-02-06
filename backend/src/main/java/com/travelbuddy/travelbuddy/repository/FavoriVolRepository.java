package com.travelbuddy.travelbuddy.repository;

import com.travelbuddy.travelbuddy.entity.FavoriVol;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FavoriVolRepository extends MongoRepository<FavoriVol, String> {
    List<FavoriVol> findByUserId(String userId);
}
