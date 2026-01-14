package com.example.api.services;

import com.example.api.domain.CreatePostRequest;
import com.example.api.domain.UpdatePostRequest;
import com.example.api.domain.entities.Post;
import com.example.api.domain.entities.User;

import java.util.List;
import java.util.UUID;

public interface PostService {
    List<Post> listPosts(UUID categoryId, UUID tagId);
    List<Post> listDraftPosts(User user);
    Post createPost(User user, CreatePostRequest createPostRequest);
    Post getPostById(UUID postId);
    Post updatePost(UUID id, UpdatePostRequest updatePostRequest, User user);
    void deletePost(UUID id, User user);
}
