package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import com.investmentai.ai.model.AIProviderResponse;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published immediately after an AI provider successfully
 * generates a response.
 *
 * <p>
 * This event indicates that the provider execution
 * completed successfully and the raw response is now
 * available for post-processing.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Response Logging</li>
 *     <li>Audit Trail</li>
 *     <li>Token Usage Collection</li>
 *     <li>Cost Tracking</li>
 *     <li>Analytics</li>
 *     <li>Caching</li>
 *     <li>Transformation into AIAnalysisResult</li>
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
public class AIResponseGeneratedEvent extends AIBaseEvent {

    /**
     * Provider response.
     */
    private final AIProviderResponse providerResponse;

    /**
     * Provider execution time.
     */
    private final long executionTimeMs;

    /**
     * Response generation timestamp.
     */
    private final Instant generatedAt;

    /**
     * Indicates whether response came from cache.
     */
    private final boolean cacheHit;

    /**
     * Constructor.
     *
     * @param source source
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param providerResponse provider response
     * @param executionTimeMs provider execution time
     * @param cacheHit whether response was served from cache
     */
    public AIResponseGeneratedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            AIProviderResponse providerResponse,
            long executionTimeMs,
            boolean cacheHit) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIResponseGeneratedEvent.class.getSimpleName()
        );

        this.providerResponse = providerResponse;
        this.executionTimeMs = executionTimeMs;
        this.cacheHit = cacheHit;
        this.generatedAt = Instant.now();
    }

}