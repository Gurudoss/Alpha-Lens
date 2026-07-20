package com.investmentai.ai.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
        name = "ai_audit_log",
        indexes = {

                @Index(
                        name = "idx_audit_uuid",
                        columnList = "audit_uuid",
                        unique = true
                ),

                @Index(
                        name = "idx_audit_user",
                        columnList = "user_id"
                ),

                @Index(
                        name = "idx_audit_action",
                        columnList = "action"
                ),

                @Index(
                        name = "idx_audit_entity",
                        columnList = "entity_name"
                ),

                @Index(
                        name = "idx_audit_created",
                        columnList = "created_at"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIAuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            name = "audit_uuid",
            nullable = false,
            unique = true,
            updatable = false,
            length = 36
    )
    private String auditUuid;

    @Column(
            name = "user_id",
            nullable = false
    )
    private Long userId;

    @Column(
            nullable = false,
            length = 100
    )
    private String action;

    @Column(
            name = "entity_name",
            nullable = false,
            length = 100
    )
    private String entityName;

    @Column(
            name = "entity_id",
            nullable = false
    )
    private Long entityId;

    @Column(
            name = "request_id",
            length = 100
    )
    private String requestId;

    @Column(
            name = "ip_address",
            length = 45
    )
    private String ipAddress;

    @Column(
            name = "user_agent",
            length = 500
    )
    private String userAgent;

    @Lob
    private String oldValue;

    @Lob
    private String newValue;

    @Lob
    private String description;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Boolean success = Boolean.TRUE;

    @Column(
            length = 1000
    )
    private String errorMessage;

    @Column(
            name = "created_at",
            nullable = false,
            updatable = false
    )
    private LocalDateTime createdAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {

        if (auditUuid == null) {
            auditUuid = UUID.randomUUID().toString();
        }

        createdAt = LocalDateTime.now();

    }

}