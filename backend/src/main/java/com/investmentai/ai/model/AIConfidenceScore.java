package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;
import java.time.Instant;
import java.util.UUID;

/**
 * Represents the confidence of an AI-generated analysis.
 *
 * <p>
 * Confidence is not just a percentage. It also explains
 * why the AI trusts its own analysis and which factors
 * contributed to that confidence.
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
public class AIConfidenceScore implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Confidence identifier.
     */
    @Builder.Default
    private UUID confidenceId = UUID.randomUUID();

    /**
     * Overall AI confidence (0-100).
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double overallConfidence = 0.0;

    /**
     * Confidence based on financial data quality.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double financialDataConfidence = 0.0;

    /**
     * Confidence based on market data.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double marketDataConfidence = 0.0;

    /**
     * Confidence based on news reliability.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double newsConfidence = 0.0;

    /**
     * Confidence based on technical indicators.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double technicalConfidence = 0.0;

    /**
     * Confidence based on macroeconomic analysis.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double macroConfidence = 0.0;

    /**
     * Confidence based on AI model consistency.
     */
    @Builder.Default
    @DecimalMin("0")
    @DecimalMax("100")
    private Double modelConfidence = 0.0;

    /**
     * Number of data sources analyzed.
     */
    @Builder.Default
    private Integer dataSources = 0;

    /**
     * Number of AI agents participating.
     */
    @Builder.Default
    private Integer contributingAgents = 0;

    /**
     * Whether sufficient data was available.
     */
    @Builder.Default
    private boolean sufficientData = true;

    /**
     * Whether conflicting information was detected.
     */
    @Builder.Default
    private boolean conflictingSignals = false;

    /**
     * Executive explanation.
     */
    private String summary;

    /**
     * Detailed explanation.
     */
    private String reasoning;

    /**
     * Timestamp.
     */
    @Builder.Default
    private Instant createdAt = Instant.now();

    /**
     * Returns true if confidence is high.
     */
    public boolean isHighConfidence() {
        return overallConfidence >= 80;
    }

    /**
     * Returns true if confidence is moderate.
     */
    public boolean isModerateConfidence() {
        return overallConfidence >= 60 && overallConfidence < 80;
    }

    /**
     * Returns true if confidence is low.
     */
    public boolean isLowConfidence() {
        return overallConfidence < 60;
    }

    /**
     * Returns true if conflicting signals exist.
     */
    public boolean hasConflictingSignals() {
        return conflictingSignals;
    }

    /**
     * Returns true if enough data exists.
     */
    public boolean hasSufficientData() {
        return sufficientData;
    }

}