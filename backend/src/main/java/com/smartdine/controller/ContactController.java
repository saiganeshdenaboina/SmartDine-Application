package com.smartdine.controller;

import com.smartdine.entity.ContactMessage;
import com.smartdine.service.ContactService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for contact message submissions.
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    /** Accepts a contact message from the frontend and saves it. */
    @PostMapping
    public ResponseEntity<ContactMessage> submitMessage(@RequestBody ContactMessage message) {
        ContactMessage saved = contactService.saveMessage(message);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    /** Returns all contact messages. Intended for simple admin views. */
    @GetMapping
    public List<ContactMessage> getAllMessages() {
        return contactService.getAllMessages();
    }
}
