package com.example.order.Service;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.order.Entity.Food;
import com.example.order.Repository.FoodRepo;

@Service
public class FoodService {

    @Autowired
    private FoodRepo repository;

    public Food saveFood(Food food) {
        return repository.save(food);
    }

    public List<Food> getAllFoods() {
        return repository.findAll();
    }

    public Food getFoodById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public Food updateFood(Integer id, Food food) {

        Food existing = repository.findById(id).orElse(null);

        if (existing != null) {

            existing.setFoodName(food.getFoodName());
            existing.setCategory(food.getCategory());
            existing.setPrice(food.getPrice());
            existing.setRestaurant(food.getRestaurant());

            return repository.save(existing);
        }

        return null;
    }

    public String deleteFood(Integer id) {

        repository.deleteById(id);

        return "Food Deleted Successfully";
    }

}
