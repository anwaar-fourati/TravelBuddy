package com.travelbuddy.travelbuddy.model;


import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "weather")
public class Weather {
    @Id
    private String id;

    private String city;       // ex: "Paris"
    private String date;       // format yyyy-MM-dd (ex: "2025-11-20")
    private double temperature;
    private String description; // ex: "light rain"
    private String advice;   // pour le style vestimentaire
    private String quote;    // pour la citation inspirante

    public Weather() {}

    public Weather(String city, String date, double temperature, String description, String advice, String quote) {
        this.city = city;
        this.date = date;
        this.temperature = temperature;
        this.description = description;
        this.advice = advice;
        this.quote = quote;


    }




    // Getters / setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public double getTemperature() { return temperature; }
    public void setTemperature(double temperature) { this.temperature = temperature; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getAdvice() { return advice; }
    public void setAdvice(String advice) { this.advice = advice; }

    public String getQuote() { return quote; }
    public void setQuote(String quote) { this.quote = quote; }
}
