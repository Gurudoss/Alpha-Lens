package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIChatHistory;
import com.investmentai.ai.entity.AIConversation;
import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.ChatRole;
import com.investmentai.ai.enums.MessageStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AIChatHistoryRepository
        extends JpaRepository<AIChatHistory, Long> {

    Optional<AIChatHistory> findByMessageUuid(
            String messageUuid
    );

    boolean existsByMessageUuid(
            String messageUuid
    );

    List<AIChatHistory> findByConversation(
            AIConversation conversation
    );

    List<AIChatHistory> findByConversationOrderByCreatedAtAsc(
            AIConversation conversation
    );

    List<AIChatHistory> findByConversationOrderByCreatedAtDesc(
            AIConversation conversation
    );

    List<AIChatHistory> findByRole(
            ChatRole role
    );

    List<AIChatHistory> findByStatus(
            MessageStatus status
    );

    List<AIChatHistory> findByProvider(
            AIProviderType provider
    );

    List<AIChatHistory> findByModel(
            AIModelType model
    );

    List<AIChatHistory> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    List<AIChatHistory> findTop100ByOrderByCreatedAtDesc();

    void deleteByConversation(
            AIConversation conversation
    );

}