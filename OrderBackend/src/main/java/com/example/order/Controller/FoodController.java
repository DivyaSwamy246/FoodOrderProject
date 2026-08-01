package com.example.order.Controller;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.order.Entity.Food;
import com.example.order.Service.FoodService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/foods")
@CrossOrigin(origins = "*")
public class FoodController {

    @Autowired
    private FoodService service;

    // Add Food
    @PostMapping
    public Food saveFood(@Valid @RequestBody Food food) {
        return service.saveFood(food);
    }

    // Get All Foods
    @GetMapping
    public List<Food> getAllFoods() {
        return service.getAllFoods();
    }

    // Get Food By Id
    @GetMapping("/{id}")
    public Food getFoodById(@PathVariable Integer id) {
        return service.getFoodById(id);
    }

    // Update Food
    @PutMapping("/{id}")
    public Food updateFood(@PathVariable Integer id,
                           @Valid @RequestBody Food food) {
        return service.updateFood(id, food);
    }

    // Delete Food
    @DeleteMapping("/{id}")
    public String deleteFood(@PathVariable Integer id) {
        return service.deleteFood(id);
    }
}
