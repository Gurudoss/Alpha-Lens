package com.investmentai.company.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "company_profiles")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "company_id",
            nullable = false,
            unique = true,
            foreignKey = @ForeignKey(name = "fk_company_profile_company")
    )
    private Company company;

    @Column(length = 5000)
    private String businessSummary;

    @Column(length = 5000)
    private String businessModel;

    @Column(length = 3000)
    private String mission;

    @Column(length = 3000)
    private String vision;

    @Column(length = 5000)
    private String productsAndServices;

    @Column(length = 5000)
    private String revenueModel;

    @Column(length = 5000)
    private String customerSegments;

    @Column(length = 5000)
    private String geographicPresence;

    @Column(length = 5000)
    private String competitiveAdvantage;

    @Column(length = 5000)
    private String economicMoat;

    @Column(length = 5000)
    private String investmentHighlights;

    @Column(length = 5000)
    private String companyHistory;

    @Column(length = 5000)
    private String riskFactors;

    @Column(length = 5000)
    private String investorRelationsUrl;

    @Column(length = 5000)
    private String secFilingsUrl;

    @Column(length = 5000)
    private String annualReportUrl;

    @Column(length = 1000)
    private String logoUrl;

    @Column(length = 1000)
    private String headquartersAddress;

    @Column(length = 100)
    private String phoneNumber;

    @Column(length = 255)
    private String email;

    @Builder.Default
    private Boolean verified = false;

    private Instant lastSyncedAt;

    private Instant createdAt;

    private Instant updatedAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = Instant.now();
        this.updatedAt = Instant.now();

        if (lastSyncedAt == null) {
            lastSyncedAt = Instant.now();
        }
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = Instant.now();
    }

}