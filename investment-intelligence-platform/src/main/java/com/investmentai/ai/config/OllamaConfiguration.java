package com.investmentai.ai.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Getter
@Setter
@Configuration
@ConfigurationProperties(prefix = "ai.ollama")
public class OllamaConfiguration {

    /**
     * Enable Ollama Provider
     */
    private boolean enabled = false;

    /**
     * Ollama Server URL
     * Example:
     * http://localhost:11434
     */
    private String baseUrl = "http://localhost:11434";

    /**
     * Default Local Model
     * Example:
     * llama3.1
     * mistral
     * qwen2.5
     */
    private String model = "llama3.1";

    /**
     * Request Timeout (seconds)
     */
    private int timeout = 300;

}