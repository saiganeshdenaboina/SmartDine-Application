package com.smartdine.controller;

import com.smartdine.entity.FoodItem;
import com.smartdine.service.FoodService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for customer food menu listing.
 */
@RestController
@RequestMapping("/api/foods")
public class FoodController {

    private final FoodService foodService;

    public FoodController(FoodService foodService) {
        this.foodService = foodService;
    }

    @GetMapping
    public List<FoodItem> getAllFoods() {
        return foodService.getAllFoodItems();
    }

    // Note: admin operations are in AdminFoodController
}
