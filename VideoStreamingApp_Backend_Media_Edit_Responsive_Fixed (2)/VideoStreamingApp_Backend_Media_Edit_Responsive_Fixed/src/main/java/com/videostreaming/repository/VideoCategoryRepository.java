package com.videostreaming.repository;

import com.videostreaming.entity.VideoCategory;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideoCategoryRepository extends JpaRepository<VideoCategory, Integer> {
    List<VideoCategory> findByVideoId(Integer videoId);
    List<VideoCategory> findByCategoryId(Integer categoryId);
    void deleteByVideoId(Integer videoId);
}
