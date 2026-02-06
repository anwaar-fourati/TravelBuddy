package com.travelbuddy.travelbuddy.Repository;


 import com.travelbuddy.travelbuddy.model.Weather;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface WeatherRepository extends MongoRepository<Weather, String> {
    Optional<Weather> findByCityAndDate(String city, String date);
}
