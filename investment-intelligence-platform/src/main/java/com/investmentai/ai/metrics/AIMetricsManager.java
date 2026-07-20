package com.investmentai.ai.metrics;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class AIMetricsManager {

    private final AIUsageMetrics usageMetrics;

    private final TokenMetrics tokenMetrics;

    private final ResponseTimeMetrics responseTimeMetrics;

    private final ProviderMetrics providerMetrics;

    private final CacheMetrics cacheMetrics;

    private final CostMetrics costMetrics;

    private final ErrorMetrics errorMetrics;

    private final ModelMetrics modelMetrics;

    private final RateLimitMetrics rateLimitMetrics;

    /**
     * Record cache hit.
     */
    public void recordCacheHit() {

        cacheMetrics.incrementHit();

    }

    /**
     * Record cache miss.
     */
    public void recordCacheMiss() {

        cacheMetrics.incrementMiss();

    }

    /**
     * Record AI cost.
     */
    public void recordCost(BigDecimal cost) {

        costMetrics.addCost(cost);

    }

    /**
     * Record model usage.
     */
    public void recordModel(String model) {

        modelMetrics.increment(model);

    }

    /**
     * Record error type.
     */
    public void recordError(String error) {

        errorMetrics.increment(error);

    }

    /**
     * Record rate limit event.
     */
    public void recordRateLimit() {

        rateLimitMetrics.increment();

    }

    /**
     * Record successful AI request.
     */
    public void recordSuccess(
            String provider,
            String model,
            long responseTime,
            long promptTokens,
            long completionTokens) {

        usageMetrics.request();

        usageMetrics.success();

        providerMetrics.increment(provider);

        modelMetrics.increment(model);

        responseTimeMetrics.record(responseTime);

        tokenMetrics.addPromptTokens(promptTokens);

        tokenMetrics.addCompletionTokens(completionTokens);

    }

    /**
     * Record failed AI request.
     */
    public void recordFailure(
            String provider,
            String error,
            long responseTime) {

        usageMetrics.request();

        usageMetrics.failure();

        providerMetrics.increment(provider);

        errorMetrics.increment(error);

        responseTimeMetrics.record(responseTime);

    }

}