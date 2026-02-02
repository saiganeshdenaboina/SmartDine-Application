package com.smartdine.controller;

import com.smartdine.entity.Order;
import com.smartdine.repository.OrderRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin controller for viewing all orders.
 */
@RestController
@RequestMapping("/api/admin/orders")
public class AdminOrderController {

    private final OrderRepository orderRepository;

    public AdminOrderController(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    private boolean isAdmin(String headerRole, String paramRole) {
        String role = headerRole != null && !headerRole.isEmpty() ? headerRole : paramRole;
        return "ADMIN".equals(role);
    }

    @GetMapping
    public ResponseEntity<?> getAllOrders(@RequestHeader(value = "X-Role", required = false) String headerRole,
                                          @RequestParam(value = "role", required = false) String paramRole) {
        if (!isAdmin(headerRole, paramRole)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied");
        }
        List<Order> orders = orderRepository.findAll();
        return ResponseEntity.ok(orders);
    }
}
