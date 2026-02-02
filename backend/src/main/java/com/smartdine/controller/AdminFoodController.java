package com.smartdine.controller;

import com.smartdine.entity.FoodItem;
import com.smartdine.service.FoodService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin controller for managing food items.
 * Role is checked via header `X-Role` or request param `role`.
 */
@RestController
@RequestMapping("/api/admin/foods")
public class AdminFoodController {

    private final FoodService foodService;

    public AdminFoodController(FoodService foodService) {
        this.foodService = foodService;
    }

    private boolean isAdmin(String headerRole, String paramRole) {
        String role = headerRole != null && !headerRole.isEmpty() ? headerRole : paramRole;
        return "ADMIN".equals(role);
    }

    @PostMapping
    public ResponseEntity<?> addFood(@RequestHeader(value = "X-Role", required = false) String headerRole,
                                     @RequestParam(value = "role", required = false) String paramRole,
                                     @RequestBody FoodItem item) {
        if (!isAdmin(headerRole, paramRole)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied");
        }
        FoodItem saved = foodService.addFoodItem(item);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<?> getAll(@RequestHeader(value = "X-Role", required = false) String headerRole,
                                    @RequestParam(value = "role", required = false) String paramRole) {
        if (!isAdmin(headerRole, paramRole)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied");
        }
        List<FoodItem> list = foodService.getAllFoodItems();
        return ResponseEntity.ok(list);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@RequestHeader(value = "X-Role", required = false) String headerRole,
                                    @RequestParam(value = "role", required = false) String paramRole,
                                    @PathVariable Long id) {
        if (!isAdmin(headerRole, paramRole)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied");
        }
        foodService.deleteFoodItem(id);
        return ResponseEntity.ok("Deleted");
    }
}
