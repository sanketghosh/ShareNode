package com.example.api.mappers;


import com.example.api.domain.CreatePostRequest;
import com.example.api.domain.UpdatePostRequest;
import com.example.api.domain.dtos.CreatePostRequestDTO;
import com.example.api.domain.dtos.PostResponseDTO;
import com.example.api.domain.dtos.UpdatePostRequestDTO;
import com.example.api.domain.entities.Post;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface PostMapper {

    @Mapping(target = "author", source = "author")
    @Mapping(target = "category", source = "category")
    @Mapping(target = "tags", source = "tags")
    PostResponseDTO toDto(Post post);

    CreatePostRequest toCreatePostRequest(CreatePostRequestDTO createPostRequestDTO);

    UpdatePostRequest toUpdatePostRequest(UpdatePostRequestDTO updatePostRequestDTO);
}
