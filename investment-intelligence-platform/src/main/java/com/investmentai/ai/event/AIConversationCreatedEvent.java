package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published when a new AI conversation is created.
 *
 * <p>
 * This event marks the beginning of an AI conversation
 * lifecycle. It enables conversation tracking, analytics,
 * auditing, and initialization of conversation resources.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>Conversation History</li>
 *     <li>Session Initialization</li>
 *     <li>Audit Logging</li>
 *     <li>Analytics</li>
 *     <li>User Activity Tracking</li>
 *     <li>Conversation Metrics</li>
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
public class AIConversationCreatedEvent extends AIBaseEvent {

    /**
     * Conversation identifier.
     */
    private final UUID conversationId;

    /**
     * Conversation title.
     */
    private final String title;

    /**
     * Conversation creation time.
     */
    private final Instant createdAt;

    /**
     * Indicates whether this is the user's first conversation.
     */
    private final boolean firstConversation;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param conversationId conversation identifier
     * @param title conversation title
     * @param firstConversation whether this is the user's first conversation
     */
    public AIConversationCreatedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            UUID conversationId,
            String title,
            boolean firstConversation) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIConversationCreatedEvent.class.getSimpleName()
        );

        this.conversationId = conversationId;
        this.title = title;
        this.firstConversation = firstConversation;
        this.createdAt = Instant.now();
    }

}