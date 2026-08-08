package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIConversation;
import com.investmentai.ai.enums.ConversationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AIConversationRepository
        extends JpaRepository<AIConversation, Long> {

    Optional<AIConversation> findByConversationUuid(
            String conversationUuid
    );

    boolean existsByConversationUuid(
            String conversationUuid
    );

    List<AIConversation> findByUserId(
            Long userId
    );

    List<AIConversation> findByUserIdOrderByUpdatedAtDesc(
            Long userId
    );

    List<AIConversation> findByStatus(
            ConversationStatus status
    );

    List<AIConversation> findByUserIdAndStatus(
            Long userId,
            ConversationStatus status
    );

    List<AIConversation> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    void deleteByConversationUuid(
            String conversationUuid
    );

}