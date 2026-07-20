package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIAnalysisCache;
import com.investmentai.ai.enums.AnalysisType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AIAnalysisCacheRepository
        extends JpaRepository<AIAnalysisCache, Long> {

    Optional<AIAnalysisCache> findBySymbolAndAnalysisType(
            String symbol,
            AnalysisType analysisType
    );

    List<AIAnalysisCache> findByExpiresAtBefore(
            LocalDateTime expiresAt
    );

    void deleteByExpiresAtBefore(
            LocalDateTime expiresAt
    );

    boolean existsBySymbolAndAnalysisType(
            String symbol,
            AnalysisType analysisType
    );

}