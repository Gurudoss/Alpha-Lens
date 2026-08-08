package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIAnalysisResult;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published when AI analysis has been successfully completed.
 *
 * <p>
 * This event is fired after the raw AI provider response has
 * been transformed into the platform's standardized
 * {@link AIAnalysisResult}.
 * </p>
 *
 * <p>
 * At this stage, the analysis is provider-independent and can
 * be consumed by other business modules.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Investment Decision Engine</li>
 *     <li>Portfolio Analysis</li>
 *     <li>Risk Assessment</li>
 *     <li>Notification Service</li>
 *     <li>Report Generation</li>
 *     <li>Dashboard Updates</li>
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
public class AIAnalysisCompletedEvent extends AIBaseEvent {

    /**
     * Final standardized analysis result.
     */
    private final AIAnalysisResult analysisResult;

    /**
     * Total processing time.
     */
    private final long processingTimeMs;

    /**
     * Completion timestamp.
     */
    private final Instant completedAt;

    /**
     * Indicates whether analysis completed successfully.
     */
    private final boolean successful;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param analysisResult completed analysis result
     * @param processingTimeMs total processing time
     * @param successful analysis status
     */
    public AIAnalysisCompletedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            AIAnalysisResult analysisResult,
            long processingTimeMs,
            boolean successful) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIAnalysisCompletedEvent.class.getSimpleName()
        );

        this.analysisResult = analysisResult;
        this.processingTimeMs = processingTimeMs;
        this.successful = successful;
        this.completedAt = Instant.now();
    }

}