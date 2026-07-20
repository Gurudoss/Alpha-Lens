package com.investmentai.ai.entity;

import com.investmentai.ai.enums.ConversationStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(
        name = "ai_conversation",
        indexes = {

                @Index(name = "idx_conversation_uuid",
                        columnList = "conversation_uuid",
                        unique = true),

                @Index(name = "idx_conversation_user",
                        columnList = "user_id"),

                @Index(name = "idx_conversation_status",
                        columnList = "status"),

                @Index(name = "idx_conversation_created",
                        columnList = "created_at")

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIConversation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            name = "conversation_uuid",
            nullable = false,
            unique = true,
            updatable = false,
            length = 36
    )
    private String conversationUuid;

    @Column(
            name = "user_id",
            nullable = false
    )
    private Long userId;

    @Column(
            nullable = false,
            length = 200
    )
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(
            nullable = false,
            length = 30
    )
    @Builder.Default
    private ConversationStatus status = ConversationStatus.ACTIVE;

    @OneToMany(
            mappedBy = "conversation",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    @Builder.Default
    private List<AIChatHistory> messages = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        if (conversationUuid == null) {
            conversationUuid = UUID.randomUUID().toString();
        }

        LocalDateTime now = LocalDateTime.now();

        createdAt = now;
        updatedAt = now;

    }

    @PreUpdate
    protected void onUpdate() {

        updatedAt = LocalDateTime.now();

    }

}