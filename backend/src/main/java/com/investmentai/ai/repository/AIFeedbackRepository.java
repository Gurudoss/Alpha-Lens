package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIFeedback;
import com.investmentai.ai.entity.AIChatHistory;
import com.investmentai.ai.entity.AIConversation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AIFeedbackRepository
        extends JpaRepository<AIFeedback, Long> {

    List<AIFeedback> findByUserId(
            Long userId
    );

    List<AIFeedback> findByConversation(
            AIConversation conversation
    );

    List<AIFeedback> findByChatMessage(
            AIChatHistory chatMessage
    );

    List<AIFeedback> findByRating(
            Integer rating
    );

    List<AIFeedback> findByHelpful(
            Boolean helpful
    );

    List<AIFeedback> findByAccurate(
            Boolean accurate
    );

    List<AIFeedback> findByComplete(
            Boolean complete
    );

    List<AIFeedback> findByRelevant(
            Boolean relevant
    );

    List<AIFeedback> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    List<AIFeedback> findByUserIdOrderByCreatedAtDesc(
            Long userId
    );

    List<AIFeedback> findTop100ByOrderByCreatedAtDesc();

}