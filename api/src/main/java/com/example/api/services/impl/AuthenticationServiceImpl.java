package com.example.api.services.impl;

import com.example.api.domain.dtos.RegisterRequestDTO;
import com.example.api.domain.entities.User;
import com.example.api.repositories.UserRepository;
import com.example.api.security.BlogUserDetails;
import com.example.api.services.AuthenticationService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;



    @Value("${jwt.secret}")
    private String jwtSecretKey;

    private final Long jwtExpiryMs = 86400000L;

    @Override
    public UserDetails authenticate(String email, String password) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password)
        );
        return userDetailsService.loadUserByUsername(email);
    }

    @Override
    public String generateToken(UserDetails userDetails) {

        Map<String, Object> claims = new HashMap<>();
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(userDetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis()+jwtExpiryMs))
                .signWith(getSignInKey(), SignatureAlgorithm.HS256)
                .compact();

    }

    @Override
    public UserDetails validateToken(String token) {
        String username = extractUsername(token);
        return userDetailsService.loadUserByUsername(username);
    }

    @Override
    public String register(String name, String email, String password) {

        // check if user already exists
        if (userRepository.findByEmail(email).isPresent()){
            throw new IllegalArgumentException("User with this email already exists.");
        }

        // create new user entity
        User user = User.builder()
                .name(name)
                .email(email)
                .password(passwordEncoder.encode(password))
                .build();

        // save user
        userRepository.save(user);

        return generateToken(new BlogUserDetails(user));
    }

    private String extractUsername(String token){
       Claims claims = Jwts.parser()
               .setSigningKey(getSignInKey())
               .build()
               .parseClaimsJws(token)
               .getBody();

       return claims.getSubject();
    }


    private Key getSignInKey(){
        byte[] keyBytes = jwtSecretKey.getBytes();
        return Keys.hmacShaKeyFor(keyBytes);
    }
}
