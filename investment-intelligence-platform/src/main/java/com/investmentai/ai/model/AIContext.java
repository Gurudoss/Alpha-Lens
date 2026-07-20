package com.investmentai.ai.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Represents the complete execution context for an AI request.
 *
 * <p>
 * This object carries all metadata required during AI processing,
 * including the selected provider, model, user session,
 * execution timestamp, and custom attributes.
 * </p>
 *
 * <p>
 * It is shared between AI providers, services, routers,
 * strategies, and execution pipelines.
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
public class AIContext implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    /**
     * Unique execution identifier.
     */
    @Builder.Default
    @NotNull
    private UUID requestId = UUID.randomUUID();

    /**
     * User requesting AI analysis.
     */
    @NotBlank
    private String userId;

    /**
     * Current conversation identifier.
     */
    private String conversationId;

    /**
     * Selected AI provider.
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
     * AI model being used.
     *
     * Example:
     * gpt-5
     * claude-opus
     * gemini-2.5-pro
     */
    @NotBlank
    private String model;

    /**
     * Session identifier.
     */
    private String sessionId;

    /**
     * User locale.
     */
    @Builder.Default
    private String locale = "en-US";

    /**
     * User timezone.
     */
    @Builder.Default
    private String timeZone = "UTC";

    /**
     * Execution timestamp.
     */
    @Builder.Default
    @NotNull
    private Instant createdAt = Instant.now();

    /**
     * Indicates whether cached responses are allowed.
     */
    @Builder.Default
    private boolean cacheEnabled = true;

    /**
     * Indicates whether citations should be included.
     */
    @Builder.Default
    private boolean citationEnabled = true;

    /**
     * Indicates whether conversation history should be used.
     */
    @Builder.Default
    private boolean memoryEnabled = true;

    /**
     * Additional execution metadata.
     *
     * Used by future modules without changing the model.
     */
    @Builder.Default
    private Map<String, Object> attributes = new HashMap<>();

    /**
     * Adds a custom attribute.
     *
     * @param key attribute key
     * @param value attribute value
     */
    public void addAttribute(String key, Object value) {
        attributes.put(key, value);
    }

    /**
     * Retrieves a custom attribute.
     *
     * @param key attribute key
     * @return attribute value
     */
    public Object getAttribute(String key) {
        return attributes.get(key);
    }

    /**
     * Checks whether a custom attribute exists.
     *
     * @param key attribute key
     * @return true if present
     */
    public boolean hasAttribute(String key) {
        return attributes.containsKey(key);
    }

    /**
     * Removes a custom attribute.
     *
     * @param key attribute key
     */
    public void removeAttribute(String key) {
        attributes.remove(key);
    }

    /**
     * Clears all custom attributes.
     */
    public void clearAttributes() {
        attributes.clear();
    }
}