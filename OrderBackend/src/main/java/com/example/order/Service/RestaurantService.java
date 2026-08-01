package com.example.order.Service;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.order.Entity.Restaurant;
import com.example.order.Repository.RestaurantRepo;

@Service
public class RestaurantService {

    @Autowired
    private RestaurantRepo repository;

    public Restaurant saveRestaurant(Restaurant restaurant) {
        return repository.save(restaurant);
    }

    public List<Restaurant> getAllRestaurants() {
        return repository.findAll();
    }

    public Restaurant getRestaurantById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public Restaurant updateRestaurant(Integer id, Restaurant restaurant) {

        Restaurant existing = repository.findById(id).orElse(null);

        if (existing != null) {

            existing.setRestaurantName(restaurant.getRestaurantName());
            existing.setLocation(restaurant.getLocation());
            existing.setRating(restaurant.getRating());

            return repository.save(existing);
        }

        return null;
    }

    public String deleteRestaurant(Integer id) {

        repository.deleteById(id);

        return "Restaurant Deleted Successfully";
    }

}