package com.investmentai.ai.entity;

import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.ChatRole;
import com.investmentai.ai.enums.MessageStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
        name = "ai_chat_history",
        indexes = {

                @Index(
                        name = "idx_chat_conversation",
                        columnList = "conversation_id"
                ),

                @Index(
                        name = "idx_chat_message_uuid",
                        columnList = "message_uuid",
                        unique = true
                ),

                @Index(
                        name = "idx_chat_created",
                        columnList = "created_at"
                ),

                @Index(
                        name = "idx_chat_role",
                        columnList = "role"
                ),

                @Index(
                        name = "idx_chat_provider",
                        columnList = "provider"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIChatHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            name = "message_uuid",
            nullable = false,
            unique = true,
            updatable = false,
            length = 36
    )
    private String messageUuid;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "conversation_id",
            nullable = false
    )
    private AIConversation conversation;

    @Enumerated(EnumType.STRING)
    @Column(
            nullable = false,
            length = 20
    )
    private ChatRole role;

    @Lob
    @Column(nullable = false)
    private String content;

    @Enumerated(EnumType.STRING)
    @Column(length = 30)
    private AIProviderType provider;

    @Enumerated(EnumType.STRING)
    @Column(length = 40)
    private AIModelType model;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    @Column(
            nullable = false,
            length = 20
    )
    private MessageStatus status = MessageStatus.COMPLETED;

    @Column(name = "prompt_tokens")
    @Builder.Default
    private Long promptTokens = 0L;

    @Column(name = "completion_tokens")
    @Builder.Default
    private Long completionTokens = 0L;

    @Column(name = "total_tokens")
    @Builder.Default
    private Long totalTokens = 0L;

    @Column(name = "response_time_ms")
    @Builder.Default
    private Long responseTimeMs = 0L;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        if (messageUuid == null) {
            messageUuid = UUID.randomUUID().toString();
        }

        createdAt = LocalDateTime.now();

    }

}