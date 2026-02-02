package com.smartdine.service;

import com.smartdine.entity.ContactMessage;
import com.smartdine.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service layer for contact message operations.
 */
@Service
public class ContactService {

    @Autowired
    private ContactMessageRepository repository;

    /** Save a contact message to the database. */
    public ContactMessage saveMessage(ContactMessage message) {
        return repository.save(message);
    }

    /** Retrieve all contact messages (admin usage). */
    public List<ContactMessage> getAllMessages() {
        return repository.findAll();
    }
}
