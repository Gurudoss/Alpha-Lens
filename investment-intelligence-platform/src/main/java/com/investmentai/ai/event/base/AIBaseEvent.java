package com.investmentai.ai.event.base;

import com.investmentai.ai.model.AIContext;
import lombok.Getter;
import org.springframework.context.ApplicationEvent;

import java.time.Instant;
import java.util.UUID;

/**
 * Base class for every AI event.
 *
 * <p>
 * All AI events should extend this class.
 * It provides common metadata used for
 * logging, tracing, auditing and monitoring.
 * </p>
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
public abstract class AIBaseEvent extends ApplicationEvent {

    /**
     * Unique event identifier.
     */
    private final UUID eventId;

    /**
     * Request identifier.
     */
    private final UUID requestId;

    /**
     * User identifier.
     */
    private final UUID userId;

    /**
     * Session identifier.
     */
    private final String sessionId;

    /**
     * Event timestamp.
     */
    private final Instant eventTime;

    /**
     * Event type.
     */
    private final String eventType;

    /**
     * AI Context.
     */
    private final AIContext context;

    protected AIBaseEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            String eventType) {

        super(source);

        this.eventId = UUID.randomUUID();
        this.requestId = requestId;
        this.userId = userId;
        this.sessionId = sessionId;
        this.context = context;
        this.eventType = eventType;
        this.eventTime = Instant.now();
    }

}