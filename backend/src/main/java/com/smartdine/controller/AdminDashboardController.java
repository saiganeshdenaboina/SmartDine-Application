package com.smartdine.controller;

import com.smartdine.dto.DashboardResponse;
import com.smartdine.entity.Order;
import com.smartdine.repository.FoodItemRepository;
import com.smartdine.repository.OrderRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

/**
 * Admin dashboard controller with simple sales summary.
 */
@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {

    private final OrderRepository orderRepository;
    private final FoodItemRepository foodItemRepository;

    public AdminDashboardController(OrderRepository orderRepository, FoodItemRepository foodItemRepository) {
        this.orderRepository = orderRepository;
        this.foodItemRepository = foodItemRepository;
    }

    private boolean isAdmin(String headerRole, String paramRole) {
        String role = headerRole != null && !headerRole.isEmpty() ? headerRole : paramRole;
        return "ADMIN".equals(role);
    }
    @GetMapping
    public ResponseEntity<?> getDashboard(
            @RequestHeader(value = "X-Role", required = false) String headerRole,
            @RequestParam(value = "role", required = false) String paramRole) {

        if (!isAdmin(headerRole, paramRole)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied");
        }

        List<Order> orders = orderRepository.findAll();
        double totalSales = orders.stream().mapToDouble(o -> o.getTotalAmount()).sum();
        long totalOrders = orders.size();
        long totalFoodItems = foodItemRepository.count();

        LocalDate today = LocalDate.now();
        long todayOrders = orders.stream()
                .filter(o -> o.getOrderDate() != null &&
                        o.getOrderDate().toLocalDate().isEqual(today))
                .count();

        double todaySales = orders.stream()
                .filter(o -> o.getOrderDate() != null &&
                        o.getOrderDate().toLocalDate().isEqual(today))
                .mapToDouble(o -> o.getTotalAmount())
                .sum();

        DashboardResponse resp =
                new DashboardResponse(totalSales, totalOrders, totalFoodItems, todayOrders, todaySales);

        return ResponseEntity.ok(resp);
    }
}

    