package com.investmentai.company.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(
        name = "company_competitors",
        indexes = {
                @Index(name = "idx_competitor_company", columnList = "company_id"),
                @Index(name = "idx_competitor_ticker", columnList = "competitor_ticker"),
                @Index(name = "idx_competitor_name", columnList = "competitor_name")
        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyCompetitor {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "company_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_company_competitor_company")
    )
    private Company company;

    @Column(name = "competitor_ticker", nullable = false, length = 20)
    private String competitorTicker;

    @Column(name = "competitor_name", nullable = false, length = 200)
    private String competitorName;

    @Column(length = 100)
    private String sector;

    @Column(length = 100)
    private String industry;

    @Column(length = 100)
    private String country;

    @Column(precision = 20, scale = 2)
    private BigDecimal marketCap;

    @Column(length = 100)
    private String primaryBusiness;

    @Column(length = 2000)
    private String competitiveAdvantage;

    @Column(length = 2000)
    private String competitiveWeakness;

    @Column(length = 1000)
    private String comparisonSummary;

    @Column(precision = 5, scale = 2)
    private BigDecimal marketShare;

    @Column(length = 20)
    private String threatLevel;

    @Builder.Default
    private Boolean directCompetitor = true;

    @Builder.Default
    private Boolean active = true;

    @Column(length = 1000)
    private String sourceUrl;

    private Instant lastUpdated;

    private Instant createdAt;

    private Instant updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = Instant.now();
        updatedAt = Instant.now();

        if (lastUpdated == null) {
            lastUpdated = Instant.now();
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = Instant.now();
        lastUpdated = Instant.now();
    }
}