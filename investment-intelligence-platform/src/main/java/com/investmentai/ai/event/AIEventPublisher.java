package com.investmentai.ai.event;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;

/**
 * Central publisher for all AI events.
 *
 * <p>
 * This class wraps Spring's ApplicationEventPublisher
 * and provides a single entry point for publishing
 * AI-related events.
 * </p>
 *
 * <p>
 * Benefits:
 * <ul>
 *     <li>Loose coupling</li>
 *     <li>Centralized logging</li>
 *     <li>Easy testing and mocking</li>
 *     <li>Future support for Kafka/RabbitMQ</li>
 *     <li>Consistent event publishing</li>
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
@Slf4j
@Component
@RequiredArgsConstructor
public class AIEventPublisher {

    /**
     * Spring event publisher.
     */
    private final ApplicationEventPublisher applicationEventPublisher;

    /**
     * Publish an AI event.
     *
     * @param event event to publish
     */
    public void publish(Object event) {

        log.debug(
                "Publishing AI event: {}",
                event.getClass().getSimpleName()
        );

        applicationEventPublisher.publishEvent(event);
    }

}