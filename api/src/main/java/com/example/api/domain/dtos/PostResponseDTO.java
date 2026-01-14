package com.example.api.domain.dtos;


import com.example.api.domain.PostStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class PostResponseDTO {
    private UUID id;
    private String title;
    private String content;

    private AuthorDTO author;

    private CategoryDTO category;
    private Set<TagResponseDTO> tags;

    private Integer readingTime;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    private PostStatus postStatus;
}
