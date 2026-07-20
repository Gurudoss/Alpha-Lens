package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published when an AI cache entry is refreshed.
 *
 * <p>
 * This event is intended for monitoring and auditing cache
 * operations across the AI platform.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Cache Monitoring</li>
 *     <li>Audit Logging</li>
 *     <li>Analytics</li>
 *     <li>Performance Tracking</li>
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
public class CacheRefreshedEvent extends AIBaseEvent {

    /**
     * Cache name.
     */
    private final String cacheName;

    /**
     * Cache key.
     */
    private final String cacheKey;

    /**
     * Cache hit.
     */
    private final boolean cacheHit;

    /**
     * Refresh duration.
     */
    private final long refreshDurationMs;

    /**
     * Event timestamp.
     */
    private final Instant refreshedAt;

    /**
     * Constructor.
     */
    public CacheRefreshedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            String cacheName,
            String cacheKey,
            boolean cacheHit,
            long refreshDurationMs) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                CacheRefreshedEvent.class.getSimpleName()
        );

        this.cacheName = cacheName;
        this.cacheKey = cacheKey;
        this.cacheHit = cacheHit;
        this.refreshDurationMs = refreshDurationMs;
        this.refreshedAt = Instant.now();
    }

}