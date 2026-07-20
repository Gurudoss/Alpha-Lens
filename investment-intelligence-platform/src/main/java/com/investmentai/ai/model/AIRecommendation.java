package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.yourcompany.yourproject.ai.enums.InvestmentHorizon;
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
 * Represents the AI investment assessment.
 *
 * This class does NOT recommend BUY or SELL.
 * Instead it provides probability-based analysis and
 * quantitative scores to help investors make informed decisions.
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
public class AIRecommendation implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Assessment identifier.
     */
    @Builder.Default
    private UUID assessmentId = UUID.randomUUID();

    /**
     * Executive summary.
     */
    @NotBlank
    private String summary;

    /**
     * Detailed AI reasoning.
     */
    private String reasoning;

    /**
     * Analysis horizon.
     */
    private InvestmentHorizon investmentHorizon;

    /**
     * Overall investment attractiveness score (0-100).
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double overallScore = 0.0;

    /**
     * AI confidence in this analysis (0-100).
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double confidenceScore = 0.0;

    /**
     * Probability that the investment performs positively.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double upsideProbability = 0.0;

    /**
     * Probability that the investment underperforms.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double downsideProbability = 0.0;

    /**
     * Expected annual return (%).
     */
    private Double expectedReturn;

    /**
     * Financial health score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double financialHealthScore = 0.0;

    /**
     * Valuation score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double valuationScore = 0.0;

    /**
     * Growth potential score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double growthScore = 0.0;

    /**
     * Technical analysis score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double technicalScore = 0.0;

    /**
     * News & sentiment score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double sentimentScore = 0.0;

    /**
     * Portfolio compatibility score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double portfolioFitScore = 0.0;

    /**
     * Liquidity score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double liquidityScore = 0.0;

    /**
     * Risk score.
     * Higher value = Higher risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double riskScore = 0.0;

    /**
     * ESG score (optional).
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double esgScore = 0.0;

    /**
     * Indicates whether human review is recommended.
     */
    @Builder.Default
    private boolean manualReviewRequired = false;

    /**
     * Creation timestamp.
     */
    @Builder.Default
    private Instant createdAt = Instant.now();

    /**
     * Returns true if the opportunity is considered strong.
     */
    public boolean isHighConfidenceOpportunity() {
        return overallScore >= 80
                && confidenceScore >= 80
                && upsideProbability >= 70
                && riskScore <= 30;
    }

    /**
     * Returns true if risk is high.
     */
    public boolean isHighRisk() {
        return riskScore >= 70;
    }

    /**
     * Returns true if financial health is excellent.
     */
    public boolean hasStrongFinancialHealth() {
        return financialHealthScore >= 80;
    }

    /**
     * Returns true if valuation appears attractive.
     */
    public boolean isUndervalued() {
        return valuationScore >= 75;
    }

    /**
     * Returns true if AI confidence is high.
     */
    public boolean hasHighConfidence() {
        return confidenceScore >= 85;
    }

}