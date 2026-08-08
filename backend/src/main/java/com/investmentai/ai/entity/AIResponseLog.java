package com.investmentai.ai.entity;

import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.AIStatus;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
        name = "ai_response_log",
        indexes = {

                @Index(
                        name = "idx_response_uuid",
                        columnList = "response_uuid",
                        unique = true
                ),

                @Index(
                        name = "idx_response_request",
                        columnList = "request_uuid"
                ),

                @Index(
                        name = "idx_response_provider",
                        columnList = "provider"
                ),

                @Index(
                        name = "idx_response_status",
                        columnList = "status"
                ),

                @Index(
                        name = "idx_response_created",
                        columnList = "created_at"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIResponseLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            name = "response_uuid",
            nullable = false,
            unique = true,
            updatable = false,
            length = 36
    )
    private String responseUuid;

    @Column(
            name = "request_uuid",
            nullable = false,
            length = 36
    )
    private String requestUuid;

    @Column(
            name = "provider_request_id",
            length = 100
    )
    private String providerRequestId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AIProviderType provider;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private AIModelType model;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private AIStatus status = AIStatus.COMPLETED;

    @Lob
    @Column(nullable = false)
    private String response;

    @Column(name = "prompt_tokens")
    @Builder.Default
    private Long promptTokens = 0L;

    @Column(name = "completion_tokens")
    @Builder.Default
    private Long completionTokens = 0L;

    @Column(name = "total_tokens")
    @Builder.Default
    private Long totalTokens = 0L;

    @Column(name = "response_time_ms")
    @Builder.Default
    private Long responseTimeMs = 0L;

    @Column(
            name = "estimated_cost",
            precision = 12,
            scale = 6
    )
    @Builder.Default
    private BigDecimal estimatedCost = BigDecimal.ZERO;

    @Column(
            name = "finish_reason",
            length = 50
    )
    private String finishReason;

    @Column(
            name = "error_code",
            length = 100
    )
    private String errorCode;

    @Column(
            name = "error_message",
            length = 1000
    )
    private String errorMessage;

    @Column(
            name = "created_at",
            nullable = false,
            updatable = false
    )
    private LocalDateTime createdAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        if (responseUuid == null) {
            responseUuid = UUID.randomUUID().toString();
        }

        createdAt = LocalDateTime.now();

    }

}