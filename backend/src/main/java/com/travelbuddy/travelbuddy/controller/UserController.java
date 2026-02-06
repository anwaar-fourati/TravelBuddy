package com.travelbuddy.travelbuddy.controller;

import com.travelbuddy.travelbuddy.model.User;
import com.travelbuddy.travelbuddy.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    // ----- SIGN UP -----
    @PostMapping("/signup")
    public User signup(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String email = body.get("email");
        String password = body.get("password");
        return service.signup(username,email, password);
    }

    // ----- LOGIN -----
    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");
        return service.login(email, password);
    }

    // ----- GET FAVORITES -----
    @GetMapping("/{userId}/favorites")
    public List<String> getFavorites(@PathVariable String userId) {
        return service.getFavoriteFlights(userId);
    }

    // ----- ADD FAVORITE -----
    @PostMapping("/{userId}/favorites")
    public User addFavorite(@PathVariable String userId, @RequestBody Map<String, String> body) {
        String flightId = body.get("flightId");
        return service.addFavoriteFlight(userId, flightId);
    }

    // ----- REMOVE FAVORITE -----
    @DeleteMapping("/{userId}/favorites")
    public User removeFavorite(@PathVariable String userId, @RequestParam String flightId) {
        return service.removeFavoriteFlight(userId, flightId);
    }

    // ----- GET ALL USERS (optionnel) -----
    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }
}
