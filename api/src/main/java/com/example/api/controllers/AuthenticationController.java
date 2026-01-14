package com.example.api.controllers;


import com.example.api.domain.dtos.AuthResponseDTO;
import com.example.api.domain.dtos.LoginRequestDTO;
import com.example.api.domain.dtos.RegisterRequestDTO;
import com.example.api.services.AuthenticationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/api/v1/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService authenticationService;


    @PostMapping(path = "/login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody LoginRequestDTO loginRequestDTO){
        UserDetails userDetails = authenticationService.authenticate(
                loginRequestDTO.getEmail(),
                loginRequestDTO.getPassword()
        );

        String tokenValue = authenticationService.generateToken(userDetails);
        AuthResponseDTO authResponseDTO = AuthResponseDTO
                .builder()
                .token(tokenValue)
                .expiresIn(86400)
                .build();

        return ResponseEntity.ok(authResponseDTO);
    }

    @PostMapping(path = "/register")
    public ResponseEntity<AuthResponseDTO> register(@Valid @RequestBody RegisterRequestDTO registerRequestDTO){
        String token = authenticationService.register(
                registerRequestDTO.getName(),
                registerRequestDTO.getEmail(),
                registerRequestDTO.getPassword()
        );

        AuthResponseDTO authResponseDTO = AuthResponseDTO
                .builder()
                .token(token)
                .expiresIn(86400)
                .build();

        return new ResponseEntity<>(authResponseDTO, HttpStatus.CREATED);
    }


}
