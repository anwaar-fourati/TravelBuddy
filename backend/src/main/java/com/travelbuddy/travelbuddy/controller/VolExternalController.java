// src/main/java/com/travelbuddy/travelbuddy/controller/VolExternalController.java
package com.travelbuddy.travelbuddy.controller;

import com.travelbuddy.travelbuddy.model.Vol;
import com.travelbuddy.travelbuddy.service.VolExternalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/external-flights")
@CrossOrigin(origins = "*")
public class VolExternalController {

    @Autowired
    private VolExternalService volExternalService;

    @GetMapping
    public ResponseEntity<List<Vol>> getFlights(
            @RequestParam("from") String from,
            @RequestParam("to") String to,
            @RequestParam(value = "userId", required = false, defaultValue = "") String userId) {

        String dep = from.trim().toUpperCase();
        String arr = to.trim().toUpperCase();

        if (dep.length() != 3 || arr.length() != 3 || !dep.matches("[A-Z]{3}") || !arr.matches("[A-Z]{3}")) {
            return ResponseEntity.badRequest().build();
        }

        List<Vol> vols = volExternalService.searchFlights(dep, arr, userId.isEmpty() ? null : userId);

        return vols.isEmpty()
                ? ResponseEntity.noContent().build()
                : ResponseEntity.ok(vols);
    }
}