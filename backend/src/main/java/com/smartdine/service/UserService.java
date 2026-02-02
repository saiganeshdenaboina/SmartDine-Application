package com.smartdine.service;

import com.smartdine.entity.User;
import com.smartdine.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

/**
 * Simple user service for registration and login.
 */
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    /**
     * Register a new user. Role is always set to CUSTOMER.
     */
    public User registerUser(User user) {
        // Ensure role is always CUSTOMER for signups (prevent admin creation via frontend)
        user.setRole("CUSTOMER");
        // In a real app you would hash the password. Keep it simple here.
        return userRepository.save(user);
    }

    /**
     * Login a user by email and password. Returns user if successful, otherwise null.
     */
    public User loginUser(String email, String password) {
        Optional<User> opt = userRepository.findByEmail(email);
        if (opt.isPresent()) {
            User u = opt.get();
            if (u.getPassword().equals(password)) {
                return u;
            }
        }
        return null;
    }
}
