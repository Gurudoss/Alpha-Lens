package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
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
 * Final business result produced by the AI analysis pipeline.
 *
 * <p>
 * This model represents the standardized AI analysis returned
 * to the application regardless of which AI provider generated it.
 * </p>
 *
 * <p>
 * It combines:
 * - AI generated analysis
 * - Recommendation
 * - Risk assessment
 * - Confidence score
 * - Supporting citations
 * </p>
 *
 * Production Level:
 * MVP ✔
 * V1 ✔
 * Enterprise Ready ✔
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
public class AIAnalysisResult implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Analysis identifier.
     */
    @Builder.Default
    @NotNull
    private UUID analysisId = UUID.randomUUID();

    /**
     * Related request.
     */
    private UUID requestId;

    /**
     * Related execution.
     */
    private UUID executionId;

    /**
     * AI provider.
     */
    @NotBlank
    private String provider;

    /**
     * AI model.
     */
    @NotBlank
    private String model;

    /**
     * Main AI generated analysis.
     */
    @NotBlank
    private String summary;

    /**
     * Investment recommendation.
     */
    @Valid
    private AIRecommendation recommendation;

    /**
     * Risk assessment.
     */
    @Valid
    private AIRiskAssessment riskAssessment;

    /**
     * Confidence score.
     */
    @Valid
    private AIConfidenceScore confidenceScore;

    /**
     * Supporting evidence.
     */
    @Builder.Default
    @Valid
    private List<CitationReference> citations = new ArrayList<>();

    /**
     * Additional notes.
     */
    private String notes;

    /**
     * Whether analysis completed successfully.
     */
    @Builder.Default
    private boolean successful = true;

    /**
     * Analysis creation time.
     */
    @Builder.Default
    private Instant createdAt = Instant.now();

    /**
     * AI processing duration.
     */
    @Builder.Default
    private Long processingTimeMs = 0L;

    /**
     * Adds a citation.
     *
     * @param citation citation reference
     */
    public void addCitation(CitationReference citation) {
        citations.add(citation);
    }

    /**
     * Removes all citations.
     */
    public void clearCitations() {
        citations.clear();
    }

    /**
     * Returns whether supporting evidence exists.
     *
     * @return true if citations exist
     */
    public boolean hasCitations() {
        return !citations.isEmpty();
    }

    /**
     * Returns whether recommendation exists.
     *
     * @return true if recommendation available
     */
    public boolean hasRecommendation() {
        return recommendation != null;
    }

    /**
     * Returns whether risk assessment exists.
     *
     * @return true if available
     */
    public boolean hasRiskAssessment() {
        return riskAssessment != null;
    }

    /**
     * Returns whether confidence score exists.
     *
     * @return true if available
     */
    public boolean hasConfidenceScore() {
        return confidenceScore != null;
    }

}