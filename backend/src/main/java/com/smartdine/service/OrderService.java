package com.smartdine.service;

import com.smartdine.entity.Order;
import com.smartdine.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Service for order operations.
 */
@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    /** Place an order. Sets order date if missing. */
    public Order placeOrder(Order order) {
        if (order.getOrderDate() == null) {
            order.setOrderDate(LocalDateTime.now());
        }
        if (order.getStatus() == null) {
            order.setStatus("PLACED");
        }
        return orderRepository.save(order);
    }

    /** Get orders for a specific user */
    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    /** Get all orders */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}
