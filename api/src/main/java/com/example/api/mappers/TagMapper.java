package com.example.api.mappers;


import com.example.api.domain.PostStatus;
import com.example.api.domain.dtos.CreateTagRequestDTO;
import com.example.api.domain.dtos.TagResponseDTO;
import com.example.api.domain.entities.Post;
import com.example.api.domain.entities.Tag;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;

import java.util.Set;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface TagMapper {

    @Mapping(target = "postCount", source = "posts", qualifiedByName = "calculatePostCount")
    TagResponseDTO toDto(Tag tag);

    Tag toEntity(CreateTagRequestDTO createTagRequestDTO);

    @Named("calculatePostCount")
    default long calculatePostCount(Set<Post> posts){
        if (null == posts){
            return 0;
        }
        return posts.stream()
                .filter(post -> PostStatus.Published.equals(post.getPostStatus()))
                .count();
    }


}
