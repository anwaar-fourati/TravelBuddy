package com.travelbuddy.travelbuddy.service;

import com.travelbuddy.travelbuddy.model.User;
import com.travelbuddy.travelbuddy.Repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

import java.util.List;

@Service
public class UserService {
    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public User signup(String username,String email, String password) {
        if (repository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email déjà utilisé !");
        }
        User user = new User(username,email, password);
        return repository.save(user);
    }

    public User login(String email, String password) {
        User user = repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email ou mot de passe incorrect"));
        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Email ou mot de passe incorrect");
        }
        return user;
    }

    public User addFavoriteFlight(String userId, String flightId) {
        User user = repository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        user.getFavoriteFlights().add(flightId);
        return repository.save(user);
    }

    public User removeFavoriteFlight(String userId, String flightId) {
        User user = repository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        user.getFavoriteFlights().remove(flightId);
        return repository.save(user);
    }

    // --- Nouvelle méthode manquante ---
    public List<String> getFavoriteFlights(String userId) {
        User user = repository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return user.getFavoriteFlights();
    }

    // --- Autre méthode manquante pour controller ---
    public List<User> getAllUsers() {
        return repository.findAll();
    }
}
