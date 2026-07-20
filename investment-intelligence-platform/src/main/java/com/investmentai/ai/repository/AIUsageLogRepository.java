package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIUsageLog;
import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AIUsageLogRepository
        extends JpaRepository<AIUsageLog, Long> {

    List<AIUsageLog> findByUserId(
            Long userId
    );

    List<AIUsageLog> findByProvider(
            AIProviderType provider
    );

    List<AIUsageLog> findByModel(
            AIModelType model
    );

    List<AIUsageLog> findBySuccess(
            Boolean success
    );

    List<AIUsageLog> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    List<AIUsageLog> findByUserIdOrderByCreatedAtDesc(
            Long userId
    );

    List<AIUsageLog> findByProviderOrderByCreatedAtDesc(
            AIProviderType provider
    );

    List<AIUsageLog> findByModelOrderByCreatedAtDesc(
            AIModelType model
    );

    List<AIUsageLog> findByEstimatedCostGreaterThan(
            BigDecimal cost
    );

    List<AIUsageLog> findTop100ByOrderByCreatedAtDesc();

}