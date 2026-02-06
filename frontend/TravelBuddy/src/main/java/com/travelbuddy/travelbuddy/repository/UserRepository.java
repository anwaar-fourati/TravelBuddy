package com.travelbuddy.travelbuddy.Repository;

import com.travelbuddy.travelbuddy.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByEmail(String email);
}
