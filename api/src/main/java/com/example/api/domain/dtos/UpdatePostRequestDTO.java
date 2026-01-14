package com.example.api.domain.dtos;


import com.example.api.domain.PostStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdatePostRequestDTO {

    @NotNull(message = "Post ID should not be empty.")
    private UUID id;

    @NotBlank(message = "Title field must be filled.")
    @Size(min = 2, max= 100, message = "Title must be between {min} and {max} characters.")
    private String title;

    @NotBlank(message = "Content should not be blank.")
    @Size(min = 20, message = "Minimum {min} characters needed for content.")
    private String content;

    @NotNull(message = "Must have a category ID.")
    private UUID categoryId;

    @Builder.Default
    @Size(max = 5, message = "Maximum {max} tags allowed.")
    private Set<UUID> tagIds = new HashSet<>();

    @NotNull(message = "Post status is required.")
    private PostStatus postStatus;


}
