package com.investmentai.ai.entity;

import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.AIStatus;
import com.investmentai.ai.enums.AnalysisType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
        name = "ai_request_log",
        indexes = {

                @Index(
                        name = "idx_request_uuid",
                        columnList = "request_uuid",
                        unique = true
                ),

                @Index(
                        name = "idx_request_user",
                        columnList = "user_id"
                ),

                @Index(
                        name = "idx_request_provider",
                        columnList = "provider"
                ),

                @Index(
                        name = "idx_request_status",
                        columnList = "status"
                ),

                @Index(
                        name = "idx_request_created",
                        columnList = "created_at"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIRequestLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            name = "request_uuid",
            nullable = false,
            unique = true,
            updatable = false,
            length = 36
    )
    private String requestUuid;

    @Column(name = "user_id")
    private Long userId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AIProviderType provider;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private AIModelType model;

    @Enumerated(EnumType.STRING)
    @Column(name = "analysis_type", nullable = false, length = 40)
    private AnalysisType analysisType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private AIStatus status = AIStatus.PENDING;

    @Lob
    @Column(nullable = false)
    private String prompt;

    @Column(name = "request_tokens")
    @Builder.Default
    private Long requestTokens = 0L;

    @Column(name = "ip_address", length = 45)
    private String ipAddress;

    @Column(name = "user_agent", length = 500)
    private String userAgent;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        if (requestUuid == null) {
            requestUuid = UUID.randomUUID().toString();
        }

        createdAt = LocalDateTime.now();

    }

}