package com.investmentai.ai.event;

import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.util.UUID;

/**
 * Published after the AI router selects the provider
 * that will execute the request.
 *
 * <p>
 * This event occurs before the provider is invoked.
 * It allows monitoring, analytics, routing audits,
 * and cost optimization.
 * </p>
 *
 * Typical Uses:
 * - Provider Analytics
 * - Routing Audit
 * - Cost Optimization
 * - Provider Monitoring
 * - Load Distribution
 * - Debugging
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
public class AIProviderSelectedEvent extends AIBaseEvent {

    /**
     * Selected provider.
     */
    private final AIProviderType provider;

    /**
     * Selected model.
     */
    private final String model;

    /**
     * Routing reason.
     *
     * Examples:
     * LOW_COST
     * HIGH_ACCURACY
     * USER_SELECTION
     * FALLBACK
     * FASTEST_PROVIDER
     */
    private final String routingReason;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request id
     * @param userId user id
     * @param sessionId session id
     * @param context AI context
     * @param provider selected provider
     * @param model selected model
     * @param routingReason reason for provider selection
     */
    public AIProviderSelectedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            AIProviderType provider,
            String model,
            String routingReason) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIProviderSelectedEvent.class.getSimpleName()
        );

        this.provider = provider;
        this.model = model;
        this.routingReason = routingReason;
    }

}