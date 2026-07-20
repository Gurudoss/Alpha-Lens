package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;
import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

/**
 * Represents the complete execution result of an AI request.
 *
 * <p>
 * This model aggregates execution context, provider response,
 * execution metrics, status, and timestamps into a single object.
 * It is used by services, metrics, events, logging, and auditing.
 * </p>
 *
 * Production Level:
 * MVP ✔
 * V1 ✔
 * Enterprise Ready ✔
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
public class AIExecutionResult implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Unique execution identifier.
     */
    @Builder.Default
    @NotNull
    private UUID executionId = UUID.randomUUID();

    /**
     * AI request context.
     */
    @NotNull
    private AIRequestContext requestContext;

    /**
     * Provider response.
     */
    private AIProviderResponse providerResponse;

    /**
     * Whether execution completed successfully.
     */
    @Builder.Default
    private boolean successful = true;

    /**
     * Execution error message.
     */
    private String errorMessage;

    /**
     * Exception type.
     */
    private String exceptionType;

    /**
     * Execution start time.
     */
    @Builder.Default
    private Instant startedAt = Instant.now();

    /**
     * Execution end time.
     */
    private Instant completedAt;

    /**
     * Total execution duration in milliseconds.
     */
    @Builder.Default
    private Long executionTimeMs = 0L;

    /**
     * Retry count.
     */
    @Builder.Default
    private Integer retryCount = 0;

    /**
     * Whether response came from cache.
     */
    @Builder.Default
    private boolean cacheHit = false;

    /**
     * Whether fallback provider was used.
     */
    @Builder.Default
    private boolean fallbackUsed = false;

    /**
     * Completes execution and calculates duration.
     */
    public void complete() {
        this.completedAt = Instant.now();
        this.executionTimeMs =
                Duration.between(startedAt, completedAt).toMillis();
    }

    /**
     * Marks execution as failed.
     *
     * @param exception exception
     */
    public void fail(Exception exception) {
        this.successful = false;
        this.errorMessage = exception.getMessage();
        this.exceptionType = exception.getClass().getSimpleName();
        complete();
    }

    /**
     * Marks execution as successful.
     *
     * @param response provider response
     */
    public void success(AIProviderResponse response) {
        this.providerResponse = response;
        this.successful = true;
        complete();
    }

    /**
     * Increments retry counter.
     */
    public void incrementRetry() {
        retryCount++;
    }

    /**
     * Returns true if execution failed.
     *
     * @return failure status
     */
    public boolean hasFailed() {
        return !successful;
    }

    /**
     * Returns true if execution completed.
     *
     * @return completion status
     */
    public boolean isCompleted() {
        return completedAt != null;
    }

    /**
     * Returns provider response content safely.
     *
     * @return generated content or null
     */
    public String getContent() {
        if (providerResponse == null) {
            return null;
        }
        return providerResponse.getContent();
    }

    /**
     * Returns total tokens consumed.
     *
     * @return token count
     */
    public Integer getTotalTokens() {
        if (providerResponse == null) {
            return 0;
        }
        return providerResponse.getTotalTokens();
    }

    /**
     * Returns estimated API cost.
     *
     * @return estimated cost
     */
    public Double getEstimatedCost() {
        if (providerResponse == null) {
            return 0.0;
        }
        return providerResponse.getEstimatedCost();
    }

}