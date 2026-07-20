package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIRequestLog;
import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.AIStatus;
import com.investmentai.ai.enums.AnalysisType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AIRequestLogRepository
        extends JpaRepository<AIRequestLog, Long> {

    Optional<AIRequestLog> findByRequestUuid(
            String requestUuid
    );

    boolean existsByRequestUuid(
            String requestUuid
    );

    List<AIRequestLog> findByUserId(
            Long userId
    );

    List<AIRequestLog> findByProvider(
            AIProviderType provider
    );

    List<AIRequestLog> findByModel(
            AIModelType model
    );

    List<AIRequestLog> findByAnalysisType(
            AnalysisType analysisType
    );

    List<AIRequestLog> findByStatus(
            AIStatus status
    );

    List<AIRequestLog> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    List<AIRequestLog> findByUserIdOrderByCreatedAtDesc(
            Long userId
    );

    List<AIRequestLog> findByProviderOrderByCreatedAtDesc(
            AIProviderType provider
    );

    List<AIRequestLog> findByStatusOrderByCreatedAtDesc(
            AIStatus status
    );

    List<AIRequestLog> findTop100ByOrderByCreatedAtDesc();

    void deleteByRequestUuid(
            String requestUuid
    );

}