package com.smartdine.service;

import com.smartdine.entity.FoodItem;
import com.smartdine.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service for food item operations.
 */
@Service
public class FoodService {

    @Autowired
    private FoodItemRepository foodItemRepository;

    /** Return all food items for the menu. */
    public List<FoodItem> getAllFoodItems() {
        return foodItemRepository.findAll();
    }

    /** Add a new food item (admin) */
    public FoodItem addFoodItem(FoodItem item) {
        return foodItemRepository.save(item);
    }

    /** Delete a food item by id (admin) */
    public void deleteFoodItem(Long id) {
        foodItemRepository.deleteById(id);
    }
}
