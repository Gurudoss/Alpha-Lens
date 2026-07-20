package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

/**
 * Represents a single AI request.
 *
 * <p>
 * Encapsulates the prompt, model configuration,
 * generation parameters, and execution options.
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
public class AIRequestContext implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Shared execution context.
     */
    private AIContext context;

    /**
     * User prompt.
     */
    @NotBlank
    private String prompt;

    /**
     * Optional system prompt.
     */
    private String systemPrompt;

    /**
     * Conversation history.
     */
    @Builder.Default
    private List<String> history = new ArrayList<>();

    /**
     * Temperature.
     * Controls creativity.
     */
    @Builder.Default
    @DecimalMin("0.0")
    @DecimalMax("2.0")
    private Double temperature = 0.3;

    /**
     * Top-P sampling.
     */
    @Builder.Default
    @DecimalMin("0.0")
    @DecimalMax("1.0")
    private Double topP = 1.0;

    /**
     * Maximum tokens.
     */
    @Builder.Default
    @Min(1)
    @Max(32768)
    private Integer maxTokens = 4096;

    /**
     * Streaming enabled.
     */
    @Builder.Default
    private boolean stream = false;

    /**
     * Enable citations.
     */
    @Builder.Default
    private boolean includeCitations = true;

    /**
     * Enable reasoning.
     */
    @Builder.Default
    private boolean reasoning = true;

    /**
     * Enable JSON response.
     */
    @Builder.Default
    private boolean jsonResponse = false;

    /**
     * Enable response caching.
     */
    @Builder.Default
    private boolean cache = true;

    /**
     * Timeout in seconds.
     */
    @Builder.Default
    @Min(5)
    @Max(300)
    private Integer timeoutSeconds = 60;

    /**
     * Stop sequences.
     */
    @Builder.Default
    private List<String> stopSequences = new ArrayList<>();

    /**
     * Adds conversation history.
     *
     * @param message conversation message
     */
    public void addHistory(String message) {
        history.add(message);
    }

    /**
     * Adds a stop sequence.
     *
     * @param stop stop sequence
     */
    public void addStopSequence(String stop) {
        stopSequences.add(stop);
    }

    /**
     * Clears conversation history.
     */
    public void clearHistory() {
        history.clear();
    }

    /**
     * Clears stop sequences.
     */
    public void clearStopSequences() {
        stopSequences.clear();
    }
}