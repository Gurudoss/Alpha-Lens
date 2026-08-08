package com.investmentai.ai.entity;

import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "ai_model_configuration",
        indexes = {

                @Index(
                        name = "idx_model_type",
                        columnList = "model",
                        unique = true
                ),

                @Index(
                        name = "idx_model_provider",
                        columnList = "provider"
                ),

                @Index(
                        name = "idx_model_enabled",
                        columnList = "enabled"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIModelConfiguration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, unique = true, length = 50)
    private AIModelType model;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AIProviderType provider;

    @Column(nullable = false)
    @Builder.Default
    private Boolean enabled = true;

    @Column(name = "display_name", nullable = false, length = 100)
    private String displayName;

    @Column(name = "api_model_name", nullable = false, length = 100)
    private String apiModelName;

    @Column(name = "context_window", nullable = false)
    private Integer contextWindow;

    @Column(name = "max_output_tokens", nullable = false)
    private Integer maxOutputTokens;

    @Column(nullable = false, precision = 3, scale = 2)
    @Builder.Default
    private BigDecimal temperature = BigDecimal.valueOf(0.20);

    @Column(name = "top_p", nullable = false, precision = 3, scale = 2)
    @Builder.Default
    private BigDecimal topP = BigDecimal.ONE;

    @Column(name = "supports_streaming", nullable = false)
    @Builder.Default
    private Boolean supportsStreaming = true;

    @Column(name = "supports_function_calling", nullable = false)
    @Builder.Default
    private Boolean supportsFunctionCalling = false;

    @Column(name = "supports_json_mode", nullable = false)
    @Builder.Default
    private Boolean supportsJsonMode = true;

    @Column(name = "input_cost_per_million_tokens", precision = 12, scale = 6)
    @Builder.Default
    private BigDecimal inputCostPerMillionTokens = BigDecimal.ZERO;

    @Column(name = "output_cost_per_million_tokens", precision = 12, scale = 6)
    @Builder.Default
    private BigDecimal outputCostPerMillionTokens = BigDecimal.ZERO;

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