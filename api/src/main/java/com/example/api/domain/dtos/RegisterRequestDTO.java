package com.example.api.domain.dtos;


import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequestDTO {

    @NotBlank(message = "Name field must be filled.")
    @Size(min = 2, max = 50, message = "Name should have minimum {min} characters and maximum {max} characters.")
    private String name;

    @NotBlank(message = "Email field must be filled.")
    @Email(message = "Must be a valid email.")
    private String email;

    @NotBlank(message = "Password should not be blank.")
    @Size(min = 6, message = "Password should contain at least {min} characters.")
    private String password;

}
