package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import com.investmentai.ai.model.AIRequestContext;
import com.investmentai.ai.enums.AIProviderType;
import lombok.Getter;

import java.util.UUID;

/**
 * Published when AI request processing starts.
 *
 * <p>
 * This event is fired after:
 * - Request validation
 * - Security validation
 * - Provider routing
 *
 * and immediately before the selected AI provider
 * begins processing the request.
 * </p>
 *
 * Typical Uses:
 * - Performance Monitoring
 * - Request Tracking
 * - Distributed Tracing
 * - Audit Logging
 * - Metrics Collection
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
public class AIRequestStartedEvent extends AIBaseEvent {

    /**
     * Complete AI request.
     */
    private final AIRequestContext requestContext;

    /**
     * Selected AI provider.
     */
    private final AIProviderType provider;

    /**
     * Selected model.
     */
    private final String model;

    /**
     * Constructor.
     *
     * @param source source
     * @param requestId request id
     * @param userId user id
     * @param sessionId session id
     * @param context AI context
     * @param requestContext request context
     * @param provider provider
     * @param model model
     */
    public AIRequestStartedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            AIRequestContext requestContext,
            AIProviderType provider,
            String model) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIRequestStartedEvent.class.getSimpleName()
        );

        this.requestContext = requestContext;
        this.provider = provider;
        this.model = model;
    }

}