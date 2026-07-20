package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published when an AI request fails completely.
 *
 * <p>
 * This event is fired after all retry attempts and
 * provider fallback strategies have been exhausted,
 * and the request cannot be completed successfully.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Error Logging</li>
 *     <li>Alerting</li>
 *     <li>Incident Management</li>
 *     <li>Failure Analytics</li>
 *     <li>Audit Logging</li>
 *     <li>Monitoring</li>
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
public class AIRequestFailedEvent extends AIBaseEvent {

    /**
     * Exception message.
     */
    private final String errorMessage;

    /**
     * Exception type.
     */
    private final String exceptionType;

    /**
     * Total retry attempts.
     */
    private final int retryAttempts;

    /**
     * Indicates whether fallback providers were attempted.
     */
    private final boolean fallbackAttempted;

    /**
     * Total request duration.
     */
    private final long totalDurationMs;

    /**
     * Failure timestamp.
     */
    private final Instant failedAt;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param exception failure exception
     * @param retryAttempts total retry attempts
     * @param fallbackAttempted whether fallback providers were attempted
     * @param totalDurationMs total request duration
     */
    public AIRequestFailedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            Exception exception,
            int retryAttempts,
            boolean fallbackAttempted,
            long totalDurationMs) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIRequestFailedEvent.class.getSimpleName()
        );

        this.errorMessage = exception.getMessage();
        this.exceptionType = exception.getClass().getSimpleName();
        this.retryAttempts = retryAttempts;
        this.fallbackAttempted = fallbackAttempted;
        this.totalDurationMs = totalDurationMs;
        this.failedAt = Instant.now();
    }

}