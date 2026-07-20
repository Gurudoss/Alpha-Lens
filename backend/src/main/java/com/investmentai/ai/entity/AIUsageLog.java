package com.investmentai.ai.entity;

import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "ai_usage_log",
        indexes = {

                @Index(
                        name = "idx_usage_created",
                        columnList = "created_at"
                ),

                @Index(
                        name = "idx_usage_provider",
                        columnList = "provider"
                ),

                @Index(
                        name = "idx_usage_model",
                        columnList = "model"
                ),

                @Index(
                        name = "idx_usage_user",
                        columnList = "user_id"
                ),

                @Index(
                        name = "idx_usage_success",
                        columnList = "success"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIUsageLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AIProviderType provider;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private AIModelType model;

    @Column(name = "prompt_tokens", nullable = false)
    @Builder.Default
    private Long promptTokens = 0L;

    @Column(name = "completion_tokens", nullable = false)
    @Builder.Default
    private Long completionTokens = 0L;

    @Column(name = "total_tokens", nullable = false)
    @Builder.Default
    private Long totalTokens = 0L;

    @Column(name = "response_time_ms", nullable = false)
    @Builder.Default
    private Long responseTimeMs = 0L;

    @Column(nullable = false, precision = 12, scale = 6)
    @Builder.Default
    private BigDecimal estimatedCost = BigDecimal.ZERO;

    @Column(nullable = false)
    @Builder.Default
    private Boolean success = Boolean.TRUE;

    @Column(length = 500)
    private String errorMessage;

    @Column(name = "request_id", length = 100)
    private String requestId;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        createdAt = LocalDateTime.now();

    }

}