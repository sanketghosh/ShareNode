package com.example.api.controllers;


import com.example.api.domain.CreatePostRequest;
import com.example.api.domain.UpdatePostRequest;
import com.example.api.domain.dtos.CreatePostRequestDTO;
import com.example.api.domain.dtos.PostResponseDTO;
import com.example.api.domain.dtos.UpdatePostRequestDTO;
import com.example.api.domain.entities.Post;
import com.example.api.domain.entities.User;
import com.example.api.mappers.PostMapper;
import com.example.api.services.PostService;
import com.example.api.services.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RequestMapping(path = "/api/v1/posts")
@RestController
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;
    private final PostMapper postMapper;
    private final UserService userService;


    @GetMapping
    public ResponseEntity<List<PostResponseDTO>> listPosts(
            @RequestParam(required = false) UUID categoryId,
            @RequestParam(required = false) UUID tagId
    ) {

        List<Post> posts = postService.listPosts(categoryId, tagId);
        List<PostResponseDTO> postDtos = posts.stream()
                .map(postMapper::toDto).toList();
        return ResponseEntity.ok(postDtos);

    }

    @GetMapping(path = "/drafts")
    public ResponseEntity<List<PostResponseDTO>> listDraftPosts(@RequestAttribute UUID userId) {
        User loggedInUser = userService.getUserById(userId);
        List<Post> draftPosts = postService.listDraftPosts(loggedInUser);

        List<PostResponseDTO> draftPostDtos = draftPosts.stream()
                .map(postMapper::toDto).toList();
        return ResponseEntity.ok(draftPostDtos);
    }


    @PostMapping
    public ResponseEntity<PostResponseDTO> createPost(
            @Valid @RequestBody CreatePostRequestDTO createPostRequestDTO,
            @RequestAttribute UUID userId
    ) {
        User loggedInUser = userService.getUserById(userId);
        CreatePostRequest createPostRequest =
                postMapper.toCreatePostRequest(createPostRequestDTO);


        Post createdPost = postService.createPost(loggedInUser, createPostRequest);
        PostResponseDTO createdPostDto = postMapper.toDto(createdPost);
        return new ResponseEntity<>(createdPostDto, HttpStatus.CREATED);

    }

    @GetMapping(path = "/{id}")
    public ResponseEntity<PostResponseDTO> getPostById(@PathVariable UUID id) {
        Post post = postService.getPostById(id);
        PostResponseDTO postResponseDTO = postMapper.toDto(post);
        return ResponseEntity.ok(postResponseDTO);
    }

    @PutMapping(path = "/{id}")
    public ResponseEntity<PostResponseDTO> editPost(
            @PathVariable UUID id,
            @Valid @RequestBody UpdatePostRequestDTO updatePostRequestDTO,
            @RequestAttribute UUID userId
    ) {
        User loggedInUser = userService.getUserById(userId);
        UpdatePostRequest updatePostRequest = postMapper.toUpdatePostRequest(updatePostRequestDTO);
        Post updatedPost = postService.updatePost(id, updatePostRequest, loggedInUser);

        PostResponseDTO updatedPostDto = postMapper.toDto(updatedPost);
        return ResponseEntity.ok(updatedPostDto);
    }

    @DeleteMapping(path = "/{id}")
    public ResponseEntity<Void> deletePost(
           @PathVariable UUID id,
           @RequestAttribute UUID userId
    ){
        User loggedInUser = userService.getUserById(userId);
        postService.deletePost(id, loggedInUser);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

}
