package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.NotBlank;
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
 * Standard AI provider response.
 *
 * <p>
 * Normalizes responses from OpenAI, Gemini,
 * Claude, Ollama and future AI providers.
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
public class AIProviderResponse implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Response identifier.
     */
    @Builder.Default
    private UUID responseId = UUID.randomUUID();

    /**
     * Request identifier.
     */
    private UUID requestId;

    /**
     * AI provider.
     *
     * Example:
     * OpenAI
     * Gemini
     * Claude
     * Ollama
     */
    @NotBlank
    private String provider;

    /**
     * AI model.
     */
    @NotBlank
    private String model;

    /**
     * Generated response.
     */
    private String content;

    /**
     * Response generation status.
     */
    @Builder.Default
    private boolean success = true;

    /**
     * Error message if generation failed.
     */
    private String errorMessage;

    /**
     * Input token count.
     */
    @Builder.Default
    private Integer promptTokens = 0;

    /**
     * Output token count.
     */
    @Builder.Default
    private Integer completionTokens = 0;

    /**
     * Total tokens used.
     */
    @Builder.Default
    private Integer totalTokens = 0;

    /**
     * Response latency in milliseconds.
     */
    @Builder.Default
    private Long latencyMs = 0L;

    /**
     * Estimated API cost.
     */
    @Builder.Default
    private Double estimatedCost = 0.0;

    /**
     * Whether served from cache.
     */
    @Builder.Default
    private boolean cacheHit = false;

    /**
     * AI confidence score.
     */
    private AIConfidenceScore confidenceScore;

    /**
     * Supporting citations.
     */
    @Builder.Default
    private List<CitationReference> citations = new ArrayList<>();

    /**
     * Response timestamp.
     */
    @Builder.Default
    private Instant createdAt = Instant.now();

    /**
     * Adds a citation.
     *
     * @param citation citation reference
     */
    public void addCitation(CitationReference citation) {
        citations.add(citation);
    }

    /**
     * Clears all citations.
     */
    public void clearCitations() {
        citations.clear();
    }

    /**
     * Calculates total tokens.
     */
    public void calculateTotalTokens() {
        totalTokens = promptTokens + completionTokens;
    }

    /**
     * Returns true if the provider returned an error.
     *
     * @return true if failed
     */
    public boolean hasError() {
        return !success;
    }
}