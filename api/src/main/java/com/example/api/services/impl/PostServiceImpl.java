package com.example.api.services.impl;

import com.example.api.domain.CreatePostRequest;
import com.example.api.domain.PostStatus;
import com.example.api.domain.UpdatePostRequest;
import com.example.api.domain.entities.Category;
import com.example.api.domain.entities.Post;
import com.example.api.domain.entities.Tag;
import com.example.api.domain.entities.User;
import com.example.api.repositories.PostRepository;
import com.example.api.services.CategoryService;
import com.example.api.services.PostService;
import com.example.api.services.TagService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authorization.AuthorizationDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor

public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;
    private final CategoryService categoryService;
    private final TagService tagService;

    private static final int WORD_PER_MINUTE = 200;

    @Override
    @Transactional(readOnly = true)
    public List<Post> listPosts(
            UUID categoryId,
            UUID tagId
    ) {

        // if categoryId and tagId exist
        if (categoryId != null && tagId != null) {
            Category category = categoryService.getCategoryById(categoryId);
            Tag tag = tagService.getTagById(tagId);

            return postRepository.findAllByPostStatusAndCategoryAndTagsContaining(
                    PostStatus.Published,
                    category,
                    tag
            );

        }

        if (categoryId != null) {
            Category category = categoryService.getCategoryById(categoryId);

            return postRepository.findAllByPostStatusAndCategory(
                    PostStatus.Published,
                    category
            );

        }

        if (tagId != null) {
            Tag tag = tagService.getTagById(tagId);

            return postRepository.findAllByPostStatusAndTagsContaining(
                    PostStatus.Published,
                    tag
            );
        }

        return postRepository.findAllByPostStatus(PostStatus.Published);
    }

    @Override
    public List<Post> listDraftPosts(User user) {
        return postRepository.findAllByAuthorAndPostStatus(user, PostStatus.Draft);
    }

    @Override
    @jakarta.transaction.Transactional
    public Post createPost(User user, CreatePostRequest createPostRequest) {
        Post newPost = new Post();

        newPost.setTitle(createPostRequest.getTitle());
        newPost.setContent(createPostRequest.getContent());
        newPost.setPostStatus(createPostRequest.getPostStatus());
        newPost.setAuthor(user);
        newPost.setReadingTime(calculateReadingTime(createPostRequest.getContent()));

        Category category = categoryService.getCategoryById(createPostRequest.getCategoryId());
        newPost.setCategory(category);

        Set<UUID> tagIds = createPostRequest.getTagIds();
        List<Tag> tags = tagService.getTagsByIds(tagIds);
        newPost.setTags(new HashSet<>(tags));

        return postRepository.save(newPost);
    }

    @Override
    public Post getPostById(UUID postId) {
        return postRepository.findById(postId)
                .orElseThrow(() -> new EntityNotFoundException("Post not found with id: " + postId));
    }

    @Override
    @jakarta.transaction.Transactional
    public Post updatePost(UUID id, UpdatePostRequest updatePostRequest, User user) {

        Post existingPost = getPostById(id);

        if (!existingPost.getAuthor().getId().equals(user.getId())){
            throw new AuthorizationDeniedException("Sorry! User is not authorized to delete this post.");
        }

        existingPost.setTitle(updatePostRequest.getTitle());
        existingPost.setContent(updatePostRequest.getContent());
        existingPost.setPostStatus(updatePostRequest.getPostStatus());
        existingPost.setReadingTime(calculateReadingTime(updatePostRequest.getContent()));

        UUID updatePostCategoryId = updatePostRequest.getCategoryId();
        if (!existingPost.getCategory().getId().equals(updatePostCategoryId)){
            Category newCategory = categoryService.getCategoryById(updatePostCategoryId);
            existingPost.setCategory(newCategory);
        }

        Set<UUID> existingTagIds = existingPost.getTags().stream().map(Tag::getId).collect(Collectors.toSet());
        Set<UUID> updatePostRequestTagIds = updatePostRequest.getTagIds();
        if (!existingTagIds.equals(updatePostRequestTagIds)){
            List<Tag> newTags = tagService.getTagsByIds(updatePostRequestTagIds);
            existingPost.setTags(new HashSet<>(newTags));
        }

       return postRepository.save(existingPost);
    }

    @Override
    @jakarta.transaction.Transactional
    public void deletePost(UUID id, User user) {
        Post existingPost = getPostById(id);

        if (!existingPost.getAuthor().getId().equals(user.getId())){
            throw new AuthorizationDeniedException("Sorry! User is not authorized to delete this post.");
        }

        postRepository.delete(existingPost);
    }

    private Integer calculateReadingTime(String content){
        if (content==null||content.isEmpty()){
            return 0;
        }

        int wordCount = content.trim().split("\\s+").length;
        return (int)Math.ceil((double)wordCount/WORD_PER_MINUTE);
    }

}
