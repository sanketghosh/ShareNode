package com.example.api.services;

import com.example.api.domain.dtos.RegisterRequestDTO;
import com.example.api.domain.entities.User;
import org.springframework.security.core.userdetails.UserDetails;

public interface AuthenticationService {
    UserDetails authenticate(String email, String password);
    String generateToken(UserDetails userDetails);
    UserDetails validateToken(String token);
    String register(String name, String email, String password);
}
