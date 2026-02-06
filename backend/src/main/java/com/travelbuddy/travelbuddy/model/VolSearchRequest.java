package com.travelbuddy.travelbuddy.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class VolSearchRequest {
    private String from;
    private String to;
    private String date;
}
