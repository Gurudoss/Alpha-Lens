package com.investmentai.ai.entity;

import com.investmentai.ai.enums.AICacheStatus;
import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.AnalysisType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "ai_analysis_cache",
        indexes = {

                @Index(name = "idx_cache_symbol", columnList = "symbol"),

                @Index(name = "idx_cache_analysis", columnList = "analysis_type"),

                @Index(name = "idx_cache_provider", columnList = "provider"),

                @Index(name = "idx_cache_expires", columnList = "expires_at"),

                @Index(name = "idx_cache_symbol_analysis",
                        columnList = "symbol,analysis_type")

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIAnalysisCache {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String symbol;

    @Enumerated(EnumType.STRING)
    @Column(name = "analysis_type", nullable = false, length = 40)
    private AnalysisType analysisType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AIProviderType provider;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private AIModelType model;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private AICacheStatus cacheStatus = AICacheStatus.HIT;

    @Lob
    @Column(nullable = false)
    private String prompt;

    @Lob
    @Column(nullable = false)
    private String result;

    @Column(name = "hit_count", nullable = false)
    @Builder.Default
    private Long hitCount = 0L;

    @Column(name = "last_accessed_at")
    private LocalDateTime lastAccessedAt;

    @Column(name = "expires_at", nullable = false)
    private LocalDateTime expiresAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        LocalDateTime now = LocalDateTime.now();

        createdAt = now;

        updatedAt = now;

        lastAccessedAt = now;

    }

    @PreUpdate
    protected void onUpdate() {

        updatedAt = LocalDateTime.now();

    }

}