package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIResponseLog;
import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.AIStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AIResponseLogRepository
        extends JpaRepository<AIResponseLog, Long> {

    Optional<AIResponseLog> findByResponseUuid(
            String responseUuid
    );

    Optional<AIResponseLog> findByRequestUuid(
            String requestUuid
    );

    boolean existsByResponseUuid(
            String responseUuid
    );

    List<AIResponseLog> findByProvider(
            AIProviderType provider
    );

    List<AIResponseLog> findByModel(
            AIModelType model
    );

    List<AIResponseLog> findByStatus(
            AIStatus status
    );

    List<AIResponseLog> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    List<AIResponseLog> findByProviderOrderByCreatedAtDesc(
            AIProviderType provider
    );

    List<AIResponseLog> findByModelOrderByCreatedAtDesc(
            AIModelType model
    );

    List<AIResponseLog> findByStatusOrderByCreatedAtDesc(
            AIStatus status
    );

    List<AIResponseLog> findByEstimatedCostGreaterThan(
            BigDecimal estimatedCost
    );

    List<AIResponseLog> findByResponseTimeMsGreaterThan(
            Long responseTimeMs
    );

    List<AIResponseLog> findByErrorCodeIsNotNull();

    List<AIResponseLog> findTop100ByOrderByCreatedAtDesc();

    void deleteByResponseUuid(
            String responseUuid
    );

}