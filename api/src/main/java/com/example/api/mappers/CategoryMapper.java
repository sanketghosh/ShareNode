package com.example.api.mappers;

import com.example.api.domain.PostStatus;
import com.example.api.domain.dtos.CategoryDTO;
import com.example.api.domain.dtos.CreateCategoryRequestDTO;
import com.example.api.domain.entities.Category;
import com.example.api.domain.entities.Post;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface CategoryMapper {

    @Mapping(target = "postCount" , source = "posts", qualifiedByName = "calculatePostCount")
    CategoryDTO toDto(Category category);

    Category toEntity(CreateCategoryRequestDTO createCategoryRequestDTO);

    @Named("calculatePostCount")
    default long calculatePostCount(List<Post> posts){
        if (null == posts){
            return 0;
        }
       return posts.stream()
               .filter(post -> PostStatus.Published.equals(post.getPostStatus()))
               .count();
    }

}
