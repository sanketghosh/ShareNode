package com.example.api.services.impl;

import com.example.api.domain.entities.Category;
import com.example.api.domain.entities.Tag;
import com.example.api.repositories.TagRepository;
import com.example.api.services.TagService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TagServiceImpl implements TagService {

    private final TagRepository tagRepository;


    @Override
    public List<Tag> listTags() {
       return tagRepository.findAllWithPostCount();
    }

    @Override
    @Transactional
    public Tag createTag(Tag tag) {
        if (tagRepository.existsByNameIgnoreCase(tag.getName())){
            throw new IllegalArgumentException
                    ("Category already exists with name: "+ tag.getName());
        }
        return tagRepository.save(tag);
    }

    @Override
    public void deleteTag(UUID id) {
        Optional<Tag> tag = tagRepository.findById(id);

        if (tag.isPresent()){
            if (!tag.get().getPosts().isEmpty()){
                throw new IllegalStateException("Tag has posts associated with it.");
            }

            tagRepository.deleteById(id);
        }
    }

    @Override
    public Tag getTagById(UUID id) {
        return tagRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Tag not found with ID." + id));
    }

    @Override
    public List<Tag> getTagsByIds(Set<UUID> ids) {
        List<Tag> foundTags = tagRepository.findAllById(ids);
        if (foundTags.size()!=ids.size()){
            throw new EntityNotFoundException("Not all specified tag IDs exist.");
        }
        return foundTags;
    }


}
