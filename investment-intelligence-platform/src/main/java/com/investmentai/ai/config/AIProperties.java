package com.investmentai.ai.config;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

@Getter
@Setter
@Component
@Validated
@ConfigurationProperties(prefix = "ai")
public class AIProperties {

    /**
     * Default Provider
     * openai
     * gemini
     * claude
     * ollama
     */
    @NotBlank
    private String provider = "openai";

    /**
     * Enable AI Module
     */
    private boolean enabled = true;

    /**
     * Enable Response Cache
     */
    private boolean cacheEnabled = true;

    /**
     * Enable Streaming
     */
    private boolean streamEnabled = false;

    /**
     * Log Requests
     */
    private boolean logRequests = false;

    /**
     * Log Responses
     */
    private boolean logResponses = false;

    /**
     * Track Token Usage
     */
    private boolean trackUsage = true;

    /**
     * AI Temperature
     */
    @DecimalMin("0.0")
    @DecimalMax("2.0")
    private double temperature = 0.3;

    /**
     * Maximum Output Tokens
     */
    @Min(1)
    @Max(32000)
    private int maxTokens = 4096;

    /**
     * Connection Timeout (Seconds)
     */
    @Min(1)
    @Max(300)
    private int connectionTimeout = 30;

    /**
     * Read Timeout (Seconds)
     */
    @Min(1)
    @Max(600)
    private int readTimeout = 120;

    /**
     * Retry Count
     */
    @Min(0)
    @Max(10)
    private int retryCount = 3;

    /**
     * Retry Delay (Milliseconds)
     */
    @Min(100)
    @Max(60000)
    private long retryDelay = 1000;

    /**
     * Maximum Requests Per Minute
     */
    @Min(1)
    private int requestsPerMinute = 60;

    @Valid
    private Provider openai = new Provider();

    @Valid
    private Provider gemini = new Provider();

    @Valid
    private Provider claude = new Provider();

    @Valid
    private Provider ollama = new Provider();

    @Getter
    @Setter
    public static class Provider {

        /**
         * Enable Provider
         */
        private boolean enabled = true;

        /**
         * Provider Base URL
         */
        @NotBlank
        private String baseUrl;

        /**
         * API Key
         * (Not required for local Ollama)
         */
        private String apiKey;

        /**
         * Default Model
         */
        @NotBlank
        private String model;

    }

}