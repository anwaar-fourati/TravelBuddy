// src/main/java/com/travelbuddy/travelbuddy/entity/FavoriVol.java
package com.travelbuddy.travelbuddy.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "favori_vols")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FavoriVol {
    @Id
    private String id;

    private String userId;
    private String flightNumber;
    private String company;
    private String from;
    private String to;
    private String departureTime;
}