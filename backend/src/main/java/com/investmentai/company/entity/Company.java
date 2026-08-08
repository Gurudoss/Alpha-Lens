package com.investmentai.company.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(
        name = "companies",
        indexes = {
                @Index(name = "idx_company_ticker", columnList = "ticker", unique = true),
                @Index(name = "idx_company_name", columnList = "name"),
                @Index(name = "idx_company_sector", columnList = "sector"),
                @Index(name = "idx_company_industry", columnList = "industry"),
                @Index(name = "idx_company_exchange", columnList = "exchange")
        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 20)
    private String ticker;

    @Column(nullable = false)
    private String name;

    private String legalName;

    @Column(length = 10000)
    private String description;

    private String website;

    private String logoUrl;

    @Column(length = 100)
    private String sector;

    @Column(length = 100)
    private String industry;

    @Column(length = 50)
    private String exchange;

    @Column(length = 50)
    private String country;

    @Column(length = 20)
    private String currency;

    private String headquarters;

    private String ceo;

    private Integer foundedYear;

    private Integer employeeCount;

    private Long marketCap;

    @Builder.Default
    private Boolean active = true;

    private Instant createdAt;

    private Instant updatedAt;

    /*
     * Relationships
     */

    @OneToOne(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            fetch = FetchType.LAZY,
            orphanRemoval = true
    )
    private CompanyProfile profile;

    @OneToMany(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private java.util.List<CompanyExecutive> executives;

    @OneToMany(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private java.util.List<CompanyCompetitor> competitors;

    @OneToMany(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private java.util.List<CompanyRevenueSegment> revenueSegments;

    @OneToMany(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private java.util.List<CompanyGeographicSegment> geographicSegments;

    @OneToOne(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            fetch = FetchType.LAZY,
            orphanRemoval = true
    )
    private CompanyListing listing;

    @OneToOne(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            fetch = FetchType.LAZY,
            orphanRemoval = true
    )
    private CompanyMetadata metadata;

    @OneToMany(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private java.util.List<CompanySWOT> swot;

    @OneToMany(
            mappedBy = "company",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private java.util.List<CompanyAIAnalysis> analyses;

    @PrePersist
    public void prePersist() {
        this.createdAt = Instant.now();
        this.updatedAt = Instant.now();
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = Instant.now();
    }

}