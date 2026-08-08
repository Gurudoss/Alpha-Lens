package com.investmentai.company.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(
        name = "company_geographic_segments",
        indexes = {
                @Index(name = "idx_geo_company", columnList = "company_id"),
                @Index(name = "idx_geo_region", columnList = "region"),
                @Index(name = "idx_geo_country", columnList = "country"),
                @Index(name = "idx_geo_year", columnList = "fiscal_year")
        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyGeographicSegment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "company_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_geo_segment_company")
    )
    private Company company;

    @Column(nullable = false, length = 100)
    private String region;

    @Column(length = 100)
    private String country;

    @Column(nullable = false)
    private Integer fiscalYear;

    @Column(length = 20)
    private String fiscalQuarter;

    @Column(precision = 20, scale = 2)
    private BigDecimal revenue;

    @Column(precision = 7, scale = 2)
    private BigDecimal revenuePercentage;

    @Column(precision = 7, scale = 2)
    private BigDecimal growthRate;

    @Column(length = 10)
    private String currency;

    @Builder.Default
    private Boolean primaryRegion = false;

    @Builder.Default
    private Boolean active = true;

    @Column(length = 1000)
    private String notes;

    @Column(length = 1000)
    private String sourceUrl;

    private Instant reportedDate;

    private Instant createdAt;

    private Instant updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = Instant.now();
        updatedAt = Instant.now();

        if (reportedDate == null) {
            reportedDate = Instant.now();
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = Instant.now();
    }
}