package com.travelbuddy.travelbuddy.model;

public class DailyForecast {
    private String date;
    private double temperature;
    private String description;
    private String advice;
    private String quote;

    // Constructeur complet
    public DailyForecast(String date, double temperature, String description, String advice, String quote) {
        this.date = date;
        this.temperature = temperature;
        this.description = description;
        this.advice = advice;
        this.quote = quote;
    }

    // ---- GETTERS ----
    public String getDate() {
        return date;
    }

    public double getTemperature() {
        return temperature;
    }

    public String getDescription() {
        return description;
    }

    public String getAdvice() {
        return advice;
    }

    public String getQuote() {
        return quote;
    }

    // ---- SETTERS ----
    public void setDate(String date) {
        this.date = date;
    }

    public void setTemperature(double temperature) {
        this.temperature = temperature;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setAdvice(String advice) {
        this.advice = advice;
    }

    public void setQuote(String quote) {
        this.quote = quote;
    }
}
