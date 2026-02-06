package com.travelbuddy.travelbuddy.dto;

import lombok.Data;

import java.util.List;

@Data
public class PlaceResultDto {
    private String placeId;
    private String name;
    private String address;
    private String website;
    private String phone;
    private Double lat;
    private Double lon;
    private String category;
    private String city;

    // Ajoute ces champs
    private List<String> photoUrls;  // URLs des photos
    private Double rating;           // Note /5
    private Integer userRatingCount; // Nb avis
    private String openingHours;     // "Ouvert jusqu'à 22h"
    private String websiteUri;       // Site web
}