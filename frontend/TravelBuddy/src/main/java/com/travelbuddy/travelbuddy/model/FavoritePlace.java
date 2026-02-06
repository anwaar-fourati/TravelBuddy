package com.travelbuddy.travelbuddy.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "favorite_places")
public class FavoritePlace {

    @Id
    private String id;

    private String userId;
    private String city;
    private String category;

    private String placeId;
    private String name;
    private String address;
    private String website;
    private String phone;
    private Double lat;
    private Double lon;
}
