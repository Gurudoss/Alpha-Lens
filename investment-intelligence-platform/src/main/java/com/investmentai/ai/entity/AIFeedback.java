package com.investmentai.ai.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "ai_feedback",
        indexes = {

                @Index(
                        name = "idx_feedback_conversation",
                        columnList = "conversation_id"
                ),

                @Index(
                        name = "idx_feedback_message",
                        columnList = "message_id"
                ),

                @Index(
                        name = "idx_feedback_user",
                        columnList = "user_id"
                ),

                @Index(
                        name = "idx_feedback_rating",
                        columnList = "rating"
                ),

                @Index(
                        name = "idx_feedback_created",
                        columnList = "created_at"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIFeedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "conversation_id",
            nullable = false
    )
    private AIConversation conversation;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "message_id",
            nullable = false
    )
    private AIChatHistory message;

    @Column(
            name = "user_id",
            nullable = false
    )
    private Long userId;

    @Column(
            nullable = false
    )
    private Integer rating;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Boolean helpful = true;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Boolean accurate = true;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Boolean complete = true;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Boolean relevant = true;

    @Lob
    private String comment;

    @Column(length = 500)
    private String improvementSuggestion;

    @Column(
            name = "created_at",
            nullable = false,
            updatable = false
    )
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        LocalDateTime now = LocalDateTime.now();

        createdAt = now;
        updatedAt = now;

    }

    @PreUpdate
    protected void onUpdate() {

        updatedAt = LocalDateTime.now();

    }

}