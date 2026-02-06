// src/main/java/com/travelbuddy/travelbuddy/model/Vol.java
package com.travelbuddy.travelbuddy.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vol {
    private String company;
    private String flightNumber;
    private String from;
    private String to;
    private String departureTime;
    private String arrivalTime;
    private double price;
    private String duration;
    private boolean direct;
    private String description;

    private boolean isFavorite = false; // LE CHAMP CLÉ POUR LE FRONT
}