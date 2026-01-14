package com.example.api.controllers;


import com.example.api.domain.dtos.CategoryDTO;
import com.example.api.domain.dtos.CreateCategoryRequestDTO;
import com.example.api.domain.dtos.CreateTagRequestDTO;
import com.example.api.domain.dtos.TagResponseDTO;
import com.example.api.domain.entities.Category;
import com.example.api.domain.entities.Tag;
import com.example.api.mappers.TagMapper;
import com.example.api.services.TagService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(path = "/api/v1/tags")
@RequiredArgsConstructor
public class TagController {

    private final TagService tagService;
    private final TagMapper tagMapper;

    @GetMapping
    public ResponseEntity<List<TagResponseDTO>> listTags(){
        List<TagResponseDTO> tags = tagService.listTags()
                .stream().map(tagMapper::toDto)
                .toList();
        return ResponseEntity.ok(tags);
    }

    @PostMapping
    public ResponseEntity<TagResponseDTO> createCategory(@Valid @RequestBody CreateTagRequestDTO createTagRequestDTO){
        Tag tagToCreate = tagMapper.toEntity(createTagRequestDTO);
        Tag savedTag = tagService.createTag(tagToCreate);

        return new ResponseEntity<>(
                tagMapper.toDto(savedTag),
                HttpStatus.CREATED
        );
    }

    @DeleteMapping(path = "/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable UUID id){
        tagService.deleteTag(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

}
