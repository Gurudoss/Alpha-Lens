package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import com.investmentai.ai.model.AIRequestContext;
import lombok.Getter;

import java.util.UUID;

/**
 * Published immediately after an AI request is received.
 *
 * <p>
 * This event indicates that the request has entered the
 * AI processing pipeline but has not yet been routed
 * to an AI provider.
 * </p>
 *
 * Typical Uses:
 * - Audit Logging
 * - Request Tracking
 * - Analytics
 * - Rate Limiting
 * - Request Validation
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
public class AIRequestReceivedEvent extends AIBaseEvent {

    /**
     * Complete AI request.
     */
    private final AIRequestContext requestContext;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param requestContext AI request context
     */
    public AIRequestReceivedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            AIRequestContext requestContext) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIRequestReceivedEvent.class.getSimpleName()
        );

        this.requestContext = requestContext;
    }

}