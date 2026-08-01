package com.example.order.Controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.order.Entity.Restaurant;
import com.example.order.Service.RestaurantService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/restaurants")
@CrossOrigin(origins = "*")
public class RestaurantController {

    @Autowired
    private RestaurantService service;

    // Add Restaurant
    @PostMapping
    public Restaurant saveRestaurant(@Valid @RequestBody Restaurant restaurant) {
        return service.saveRestaurant(restaurant);
    }

    // Get All Restaurants
    @GetMapping
    public List<Restaurant> getAllRestaurants() {
        return service.getAllRestaurants();
    }

    // Get Restaurant By Id
    @GetMapping("/{id}")
    public Restaurant getRestaurantById(@PathVariable Integer id) {
        return service.getRestaurantById(id);
    }

    // Update Restaurant
    @PutMapping("/{id}")
    public Restaurant updateRestaurant(@PathVariable Integer id,
                                       @Valid @RequestBody Restaurant restaurant) {
        return service.updateRestaurant(id, restaurant);
    }

    // Delete Restaurant
    @DeleteMapping("/{id}")
    public String deleteRestaurant(@PathVariable Integer id) {
        return service.deleteRestaurant(id);
    }
}
