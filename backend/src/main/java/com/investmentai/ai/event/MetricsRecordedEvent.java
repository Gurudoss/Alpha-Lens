package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published after AI request metrics have been recorded.
 *
 * <p>
 * This event provides a snapshot of request execution metrics
 * for dashboards, monitoring, analytics, and reporting.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Metrics Dashboard</li>
 *     <li>Prometheus</li>
 *     <li>Grafana</li>
 *     <li>Usage Analytics</li>
 *     <li>Performance Monitoring</li>
 * </ul>
 *
 * Production Level:
 * MVP ✔
 * V1 ✔
 * Enterprise ✔
 *
 * @author Investment AI
 * @since 1.0.0
 */
@Getter
public class MetricsRecordedEvent extends AIBaseEvent {

    /**
     * Total request duration.
     */
    private final long durationMs;

    /**
     * Total prompt tokens.
     */
    private final Integer promptTokens;

    /**
     * Total completion tokens.
     */
    private final Integer completionTokens;

    /**
     * Total tokens.
     */
    private final Integer totalTokens;

    /**
     * Estimated request cost.
     */
    private final Double estimatedCost;

    /**
     * Cache hit.
     */
    private final boolean cacheHit;

    /**
     * Metrics timestamp.
     */
    private final Instant recordedAt;

    /**
     * Constructor.
     */
    public MetricsRecordedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            long durationMs,
            Integer promptTokens,
            Integer completionTokens,
            Integer totalTokens,
            Double estimatedCost,
            boolean cacheHit) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                MetricsRecordedEvent.class.getSimpleName()
        );

        this.durationMs = durationMs;
        this.promptTokens = promptTokens;
        this.completionTokens = completionTokens;
        this.totalTokens = totalTokens;
        this.estimatedCost = estimatedCost;
        this.cacheHit = cacheHit;
        this.recordedAt = Instant.now();
    }

}