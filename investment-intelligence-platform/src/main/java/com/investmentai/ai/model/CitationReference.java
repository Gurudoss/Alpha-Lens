package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.yourcompany.yourproject.ai.enums.CitationType;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;
import java.time.Instant;
import java.util.UUID;

/**
 * Represents a supporting evidence source used during AI analysis.
 *
 * <p>
 * Every AI-generated conclusion should be traceable back
 * to one or more reliable data sources.
 * </p>
 *
 * Examples:
 * • SEC Annual Report
 * • Quarterly Earnings
 * • Reuters News
 * • Bloomberg News
 * • Market Data
 * • Financial Statements
 * • Economic Indicators
 *
 * Production Level:
 * MVP ✔
 * V1 ✔
 * Enterprise ✔
 *
 * @author Investment Intelligence Platform
 * @since 1.0.0
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class CitationReference implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Citation identifier.
     */
    @Builder.Default
    private UUID citationId = UUID.randomUUID();

    /**
     * Source name.
     *
     * Example:
     * Reuters
     * SEC
     * NSE
     * BSE
     * Alpha Vantage
     */
    @NotBlank
    private String sourceName;

    /**
     * Document or article title.
     */
    @NotBlank
    private String title;

    /**
     * Source URL.
     */
    private String url;

    /**
     * Document identifier.
     *
     * Example:
     * Filing ID
     * News ID
     * Report ID
     */
    private String referenceId;

    /**
     * Source category.
     *
     * Example:
     * NEWS
     * FINANCIAL_STATEMENT
     * MARKET_DATA
     * ECONOMIC_DATA
     * COMPANY_REPORT
     */
    private CitationType citationType;

    /**
     * Published date.
     */
    private Instant publishedAt;

    /**
     * Retrieved date.
     */
    @Builder.Default
    private Instant retrievedAt = Instant.now();

    /**
     * Confidence in this source.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double confidenceScore = 100.0;

    /**
     * Reliability score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double reliabilityScore = 100.0;

    /**
     * Whether the source has been verified.
     */
    @Builder.Default
    private boolean verified = true;

    /**
     * Short description of why this citation was used.
     */
    private String summary;

    /**
     * Returns true if this citation is highly reliable.
     *
     * @return reliability status
     */
    public boolean isHighlyReliable() {
        return reliabilityScore >= 85;
    }

    /**
     * Returns true if this citation is verified.
     *
     * @return verification status
     */
    public boolean isVerifiedSource() {
        return verified;
    }

}