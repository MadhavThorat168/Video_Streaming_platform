package com.videostreaming.repository;

import com.videostreaming.entity.VideoLike;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideoLikeRepository extends JpaRepository<VideoLike, Integer> {
    Optional<VideoLike> findByProfileIdAndVideoId(Integer profileId, Integer videoId);
    Long countByVideoIdAndLiked(Integer videoId, Boolean liked);
}
