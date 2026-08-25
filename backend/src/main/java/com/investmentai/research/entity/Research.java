package com.investmentai.research.entity;

import com.investmentai.auth.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "research",
        indexes = {
                @Index(name = "idx_research_user_id", columnList = "user_id"),
                @Index(name = "idx_research_symbol", columnList = "symbol")
        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Research {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 20)
    private String symbol;

    @Column(name = "company_name", length = 100)
    private String companyName;

    @Column(length = 30)
    private String exchange;

    @Column(name = "analysis_type", length = 30)
    private String analysisType;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(name = "financial_analysis", columnDefinition = "TEXT")
    private String financialAnalysis;

    @Column(name = "news_analysis", columnDefinition = "TEXT")
    private String newsAnalysis;

    @Column(name = "risk_analysis", columnDefinition = "TEXT")
    private String riskAnalysis;

    @Column(name = "opportunity_analysis", columnDefinition = "TEXT")
    private String opportunityAnalysis;

    @Column(columnDefinition = "TEXT")
    private String recommendation;

    @Column(name = "confidence_score")
    private Double confidenceScore;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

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