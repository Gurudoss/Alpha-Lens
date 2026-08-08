package com.investmentai.company.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(
        name = "company_executives",
        indexes = {
                @Index(name = "idx_exec_company", columnList = "company_id"),
                @Index(name = "idx_exec_name", columnList = "full_name"),
                @Index(name = "idx_exec_role", columnList = "position")
        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyExecutive {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "company_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_company_executive_company")
    )
    private Company company;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "position", nullable = false, length = 100)
    private String position;

    @Column(length = 100)
    private String department;

    @Column(length = 1000)
    private String biography;

    private LocalDate joinedCompanyDate;

    private LocalDate appointedDate;

    @Column(length = 100)
    private String nationality;

    @Column(length = 255)
    private String education;

    @Column(length = 255)
    private String previousCompany;

    @Column(precision = 18, scale = 2)
    private BigDecimal annualCompensation;

    @Column(precision = 18, scale = 2)
    private BigDecimal shareHoldings;

    @Builder.Default
    private Boolean boardMember = false;

    @Builder.Default
    private Boolean executiveOfficer = true;

    @Builder.Default
    private Boolean active = true;

    @Column(length = 500)
    private String linkedinUrl;

    @Column(length = 500)
    private String profileImageUrl;

    @Column(length = 1000)
    private String sourceUrl;

    private Instant createdAt;

    private Instant updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = Instant.now();
        updatedAt = Instant.now();
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = Instant.now();
    }
}