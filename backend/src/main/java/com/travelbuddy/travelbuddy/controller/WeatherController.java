package com.travelbuddy.travelbuddy.controller;

import com.travelbuddy.travelbuddy.model.DailyForecast;
import com.travelbuddy.travelbuddy.model.Weather;
import com.travelbuddy.travelbuddy.service.WeatherService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WeatherController {

    private final WeatherService service;

    public WeatherController(WeatherService service) {
        this.service = service;
    }

    /**
     * Exemple:
     * GET http://localhost:8080/api/weather?city=Paris&date=2025-11-20
     * date format: yyyy-MM-dd
     */
    @GetMapping("/api/weather")
    public Weather getWeather(@RequestParam String city, @RequestParam String date) {
        return service.getWeather(city.trim(), date.trim());
    }
    @GetMapping("/api/weather/period")
    public java.util.List<DailyForecast> getPeriodWeather(
            @RequestParam String city,
            @RequestParam String start,
            @RequestParam String end) {

        return service.getWeatherForPeriod(city.trim(), start.trim(), end.trim());
    }

}