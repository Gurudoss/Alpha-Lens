package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

/**
 * Published when an AI conversation is closed.
 *
 * <p>
 * This event marks the end of the conversation lifecycle.
 * It enables cleanup, analytics, auditing, and conversation
 * archival.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Conversation Archival</li>
 *     <li>Memory Cleanup</li>
 *     <li>Analytics</li>
 *     <li>Audit Logging</li>
 *     <li>Session Statistics</li>
 *     <li>Resource Cleanup</li>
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
public class AIConversationClosedEvent extends AIBaseEvent {

    /**
     * Conversation identifier.
     */
    private final UUID conversationId;

    /**
     * Conversation start time.
     */
    private final Instant startedAt;

    /**
     * Conversation end time.
     */
    private final Instant closedAt;

    /**
     * Total number of requests in the conversation.
     */
    private final int totalRequests;

    /**
     * Total number of AI responses.
     */
    private final int totalResponses;

    /**
     * Total conversation duration.
     */
    private final Duration duration;

    /**
     * Indicates whether the conversation was archived.
     */
    private final boolean archived;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param conversationId conversation identifier
     * @param startedAt conversation start time
     * @param totalRequests total requests
     * @param totalResponses total responses
     * @param archived whether conversation is archived
     */
    public AIConversationClosedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            UUID conversationId,
            Instant startedAt,
            int totalRequests,
            int totalResponses,
            boolean archived) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIConversationClosedEvent.class.getSimpleName()
        );

        this.conversationId = conversationId;
        this.startedAt = startedAt;
        this.closedAt = Instant.now();
        this.totalRequests = totalRequests;
        this.totalResponses = totalResponses;
        this.archived = archived;
        this.duration = Duration.between(startedAt, this.closedAt);
    }

}