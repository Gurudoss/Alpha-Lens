package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIAnalysisResult;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published when an AI request has been successfully completed.
 *
 * <p>
 * This is the final success event in the AI processing pipeline.
 * It indicates that the request has completed successfully and
 * the final analysis is ready to be returned to the client.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Audit Logging</li>
 *     <li>Usage Statistics</li>
 *     <li>Billing</li>
 *     <li>Performance Metrics</li>
 *     <li>Dashboard Updates</li>
 *     <li>Notifications</li>
 *     <li>Analytics</li>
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
public class AIRequestCompletedEvent extends AIBaseEvent {

    /**
     * Final analysis result.
     */
    private final AIAnalysisResult analysisResult;

    /**
     * Total request duration in milliseconds.
     */
    private final long totalDurationMs;

    /**
     * Completion timestamp.
     */
    private final Instant completedAt;

    /**
     * Whether the response was served from cache.
     */
    private final boolean cacheHit;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param analysisResult final analysis result
     * @param totalDurationMs total request duration
     * @param cacheHit whether response came from cache
     */
    public AIRequestCompletedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            AIAnalysisResult analysisResult,
            long totalDurationMs,
            boolean cacheHit) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIRequestCompletedEvent.class.getSimpleName()
        );

        this.analysisResult = analysisResult;
        this.totalDurationMs = totalDurationMs;
        this.cacheHit = cacheHit;
        this.completedAt = Instant.now();
    }

}