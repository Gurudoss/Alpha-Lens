package com.investmentai.company.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(
        name = "company_listings",
        indexes = {
                @Index(name = "idx_listing_company", columnList = "company_id", unique = true),
                @Index(name = "idx_listing_ticker", columnList = "ticker"),
                @Index(name = "idx_listing_exchange", columnList = "exchange"),
                @Index(name = "idx_listing_isin", columnList = "isin"),
                @Index(name = "idx_listing_figi", columnList = "figi")
        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyListing {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "company_id",
            nullable = false,
            unique = true,
            foreignKey = @ForeignKey(name = "fk_listing_company")
    )
    private Company company;

    @Column(nullable = false, length = 20)
    private String ticker;

    @Column(nullable = false, length = 150)
    private String exchange;

    @Column(length = 50)
    private String exchangeCode;

    @Column(length = 50)
    private String micCode;

    @Column(length = 20)
    private String primaryCurrency;

    @Column(length = 20)
    private String tradingCurrency;

    @Column(length = 30)
    private String isin;

    @Column(length = 30)
    private String cusip;

    @Column(length = 50)
    private String figi;

    @Column(length = 100)
    private String sedol;

    @Column(length = 50)
    private String lei;

    private LocalDate ipoDate;

    @Column(length = 100)
    private String listingStatus;

    @Builder.Default
    private Boolean primaryListing = true;

    @Builder.Default
    private Boolean active = true;

    @Column(length = 500)
    private String exchangeWebsite;

    @Column(length = 1000)
    private String sourceUrl;

    private Instant lastSyncedAt;

    private Instant createdAt;

    private Instant updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = Instant.now();
        updatedAt = Instant.now();

        if (lastSyncedAt == null) {
            lastSyncedAt = Instant.now();
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = Instant.now();
        lastSyncedAt = Instant.now();
    }
}