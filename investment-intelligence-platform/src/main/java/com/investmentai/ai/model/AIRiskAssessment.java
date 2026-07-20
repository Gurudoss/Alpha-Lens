package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.investmentai.ai.enums.RiskLevel;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Represents the complete AI-generated investment risk assessment.
 *
 * <p>
 * This model evaluates multiple dimensions of investment risk
 * instead of producing only a single score.
 * </p>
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
public class AIRiskAssessment implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Risk assessment identifier.
     */
    @Builder.Default
    private UUID riskAssessmentId = UUID.randomUUID();

    /**
     * Overall qualitative risk level.
     */
    @NotNull
    private RiskLevel riskLevel;

    /**
     * Overall investment risk score.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double overallRiskScore = 0.0;

    /**
     * Market risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double marketRiskScore = 0.0;

    /**
     * Price volatility risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double volatilityRiskScore = 0.0;

    /**
     * Liquidity risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double liquidityRiskScore = 0.0;

    /**
     * Credit/default risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double creditRiskScore = 0.0;

    /**
     * Macroeconomic risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double macroEconomicRiskScore = 0.0;

    /**
     * Geopolitical risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double geopoliticalRiskScore = 0.0;

    /**
     * Sector-specific risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double sectorRiskScore = 0.0;

    /**
     * Portfolio concentration risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double concentrationRiskScore = 0.0;

    /**
     * Currency/FX risk.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double currencyRiskScore = 0.0;

    /**
     * Downside probability.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double downsideProbability = 0.0;

    /**
     * Estimated Value at Risk (VaR).
     */
    private Double valueAtRisk;

    /**
     * Maximum expected drawdown (%).
     */
    private Double maximumExpectedDrawdown;

    /**
     * Executive summary.
     */
    private String summary;

    /**
     * Detailed AI reasoning.
     */
    private String reasoning;

    /**
     * Suggested mitigation strategies.
     */
    @Builder.Default
    private List<String> mitigationStrategies = new ArrayList<>();

    /**
     * Confidence in this assessment.
     */
    @Valid
    private AIConfidenceScore confidenceScore;

    /**
     * Assessment timestamp.
     */
    @Builder.Default
    private Instant createdAt = Instant.now();

    /**
     * Adds a mitigation strategy.
     *
     * @param strategy mitigation strategy
     */
    public void addMitigationStrategy(String strategy) {
        mitigationStrategies.add(strategy);
    }

    /**
     * Returns true if the investment has high risk.
     *
     * @return true if high risk
     */
    public boolean isHighRisk() {
        return overallRiskScore >= 70;
    }

    /**
     * Returns true if the investment has low risk.
     *
     * @return true if low risk
     */
    public boolean isLowRisk() {
        return overallRiskScore <= 30;
    }

    /**
     * Returns true if downside probability is significant.
     *
     * @return true if downside risk is elevated
     */
    public boolean hasHighDownsideProbability() {
        return downsideProbability >= 60;
    }

    /**
     * Returns true if mitigation strategies exist.
     *
     * @return true if strategies are available
     */
    public boolean hasMitigationStrategies() {
        return !mitigationStrategies.isEmpty();
    }

}