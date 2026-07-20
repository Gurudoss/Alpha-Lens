package com.investmentai.ai.event;

import com.investmentai.ai.event.base.AIBaseEvent;
import com.investmentai.ai.model.AIContext;
import lombok.Getter;

import java.time.Instant;
import java.util.UUID;

/**
 * Published when a user submits feedback for an AI-generated response.
 *
 * <p>
 * This event enables continuous improvement of AI quality by
 * capturing user satisfaction, corrections, and comments.
 * </p>
 *
 * Typical Uses:
 * <ul>
 *     <li>User Satisfaction Analytics</li>
 *     <li>Prompt Optimization</li>
 *     <li>Model Evaluation</li>
 *     <li>Quality Assurance</li>
 *     <li>Recommendation Improvement</li>
 *     <li>Audit Logging</li>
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
public class AIFeedbackSubmittedEvent extends AIBaseEvent {

    /**
     * Analysis identifier.
     */
    private final UUID analysisId;

    /**
     * User rating.
     *
     * Example:
     * 1-5 stars
     */
    private final Integer rating;

    /**
     * Whether the response was helpful.
     */
    private final Boolean helpful;

    /**
     * Optional feedback comment.
     */
    private final String comment;

    /**
     * Optional correction provided by the user.
     */
    private final String correction;

    /**
     * Feedback submission timestamp.
     */
    private final Instant submittedAt;

    /**
     * Constructor.
     *
     * @param source source object
     * @param requestId request identifier
     * @param userId user identifier
     * @param sessionId session identifier
     * @param context AI context
     * @param analysisId analysis identifier
     * @param rating user rating
     * @param helpful whether response was helpful
     * @param comment feedback comment
     * @param correction optional correction
     */
    public AIFeedbackSubmittedEvent(
            Object source,
            UUID requestId,
            UUID userId,
            String sessionId,
            AIContext context,
            UUID analysisId,
            Integer rating,
            Boolean helpful,
            String comment,
            String correction) {

        super(
                source,
                requestId,
                userId,
                sessionId,
                context,
                AIFeedbackSubmittedEvent.class.getSimpleName()
        );

        this.analysisId = analysisId;
        this.rating = rating;
        this.helpful = helpful;
        this.comment = comment;
        this.correction = correction;
        this.submittedAt = Instant.now();
    }

}