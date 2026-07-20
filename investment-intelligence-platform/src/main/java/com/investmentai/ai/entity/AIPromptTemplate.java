package com.investmentai.ai.entity;

import com.investmentai.ai.enums.OutputFormat;
import com.investmentai.ai.enums.PromptType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "ai_prompt_template",
        indexes = {

                @Index(
                        name = "idx_prompt_name",
                        columnList = "name",
                        unique = true
                ),

                @Index(
                        name = "idx_prompt_type",
                        columnList = "prompt_type"
                ),

                @Index(
                        name = "idx_prompt_active",
                        columnList = "active"
                )

        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIPromptTemplate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            nullable = false,
            unique = true,
            length = 100
    )
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(
            name = "prompt_type",
            nullable = false,
            length = 50
    )
    private PromptType promptType;

    @Lob
    @Column(nullable = false)
    private String systemPrompt;

    @Lob
    private String userPromptTemplate;

    @Enumerated(EnumType.STRING)
    @Column(
            nullable = false,
            length = 30
    )
    @Builder.Default
    private OutputFormat outputFormat = OutputFormat.MARKDOWN;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Integer version = 1;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Boolean active = true;

    @Column(
            nullable = false
    )
    @Builder.Default
    private Boolean defaultTemplate = false;

    @Column(length = 500)
    private String description;

    @Column(name = "created_by", length = 100)
    private String createdBy;

    @Column(name = "updated_by", length = 100)
    private String updatedBy;

    @Column(
            name = "created_at",
            nullable = false,
            updatable = false
    )
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Version
    private Long versionId;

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