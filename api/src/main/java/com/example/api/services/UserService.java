package com.example.api.services;

import com.example.api.domain.entities.User;

import java.util.UUID;

public interface UserService {
    User getUserById(UUID id);
}
