package com.investmentai.ai.entity;

import com.investmentai.ai.enums.AIProviderStatus;
import com.investmentai.ai.enums.AIProviderType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "ai_provider_configuration",
        indexes = {

                @Index(
                        name = "idx_provider_type",
                        columnList = "provider",
                        unique = true
                ),

                @Index(
                        name = "idx_provider_enabled",
                        columnList = "enabled"
                ),

                @Index(
                        name = "idx_provider_priority",
                        columnList = "priority"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIProviderConfiguration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, unique = true, length = 30)
    private AIProviderType provider;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    @Builder.Default
    private AIProviderStatus status = AIProviderStatus.ACTIVE;

    @Column(nullable = false)
    @Builder.Default
    private Boolean enabled = true;

    @Column(nullable = false)
    @Builder.Default
    private Integer priority = 1;

    @Column(name = "timeout_seconds", nullable = false)
    @Builder.Default
    private Integer timeoutSeconds = 60;

    @Column(name = "max_retry_count", nullable = false)
    @Builder.Default
    private Integer maxRetryCount = 3;

    @Column(name = "requests_per_minute", nullable = false)
    @Builder.Default
    private Integer requestsPerMinute = 60;

    @Column(name = "max_concurrent_requests", nullable = false)
    @Builder.Default
    private Integer maxConcurrentRequests = 10;

    @Column(name = "supports_streaming", nullable = false)
    @Builder.Default
    private Boolean supportsStreaming = true;

    @Column(name = "supports_function_calling", nullable = false)
    @Builder.Default
    private Boolean supportsFunctionCalling = false;

    @Column(name = "supports_json_output", nullable = false)
    @Builder.Default
    private Boolean supportsJsonOutput = true;

    @Column(length = 500)
    private String description;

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

    }

    @PreUpdate
    protected void onUpdate() {

        updatedAt = LocalDateTime.now();

    }

}