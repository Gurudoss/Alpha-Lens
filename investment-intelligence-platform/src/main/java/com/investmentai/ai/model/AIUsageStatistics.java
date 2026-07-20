package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.DecimalMin;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

/**
 * Represents AI usage statistics for a single AI request or session.
 *
 * <p>
 * Used for:
 * - Billing
 * - Monitoring
 * - Analytics
 * - Performance Metrics
 * - AI Provider Comparison
 * - User Usage Tracking
 * - Cost Optimization
 * </p>
 *
 * Production Level:
 * MVP ✔
 * V1 ✔
 * Enterprise ✔
 *
 * @author Investment Intelligence Platform
 * @since 1.0.0
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AIUsageStatistics implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Usage identifier.
     */
    @Builder.Default
    private UUID usageId = UUID.randomUUID();

    /**
     * Request identifier.
     */
    private UUID requestId;

    /**
     * User identifier.
     */
    private UUID userId;

    /**
     * Session identifier.
     */
    private String sessionId;

    /**
     * AI Provider.
     *
     * Example:
     * OpenAI
     * Gemini
     * Claude
     * Ollama
     */
    private String provider;

    /**
     * Model used.
     */
    private String model;

    /**
     * Prompt tokens.
     */
    @Builder.Default
    @DecimalMin("0")
    private Integer promptTokens = 0;

    /**
     * Completion tokens.
     */
    @Builder.Default
    @DecimalMin("0")
    private Integer completionTokens = 0;

    /**
     * Total tokens.
     */
    @Builder.Default
    @DecimalMin("0")
    private Integer totalTokens = 0;

    /**
     * Total API cost.
     */
    @Builder.Default
    private BigDecimal totalCost = BigDecimal.ZERO;

    /**
     * Response latency.
     */
    @Builder.Default
    private Long latencyMs = 0L;

    /**
     * Cache hit.
     */
    @Builder.Default
    private boolean cacheHit = false;

    /**
     * Streaming enabled.
     */
    @Builder.Default
    private boolean streaming = false;

    /**
     * Retry count.
     */
    @Builder.Default
    private Integer retryCount = 0;

    /**
     * Fallback provider used.
     */
    @Builder.Default
    private boolean fallbackProvider = false;

    /**
     * Successful execution.
     */
    @Builder.Default
    private boolean successful = true;

    /**
     * Processing timestamp.
     */
    @Builder.Default
    private Instant createdAt = Instant.now();

    /**
     * Calculates total tokens.
     */
    public void calculateTotalTokens() {
        this.totalTokens = promptTokens + completionTokens;
    }

    /**
     * Returns whether request was expensive.
     */
    public boolean isExpensiveRequest() {
        return totalCost.compareTo(new BigDecimal("1.00")) > 0;
    }

    /**
     * Returns whether execution was fast.
     */
    public boolean isFastResponse() {
        return latencyMs <= 2000;
    }

    /**
     * Returns whether request used cache.
     */
    public boolean isCacheHit() {
        return cacheHit;
    }

    /**
     * Returns token efficiency.
     */
    public double completionRatio() {

        if (promptTokens == 0) {
            return 0.0;
        }

        return (double) completionTokens / promptTokens;
    }

}