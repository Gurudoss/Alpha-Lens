package com.investmentai.ai.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AIChatRequest {

    @NotBlank(message = "Prompt cannot be empty")
    @Size(max = 5000, message = "Prompt must not exceed 5000 characters")
    private String prompt;

    @Size(max = 100, message = "Model name is too long")
    private String model;

    @Size(max = 50, message = "Provider name is too long")
    private String provider;

    private Double temperature;

    private Integer maxTokens;

    private Boolean stream;

    public AIChatRequest() {
    }

    public AIChatRequest(String prompt,
                         String model,
                         String provider,
                         Double temperature,
                         Integer maxTokens,
                         Boolean stream) {

        this.prompt = prompt;
        this.model = model;
        this.provider = provider;
        this.temperature = temperature;
        this.maxTokens = maxTokens;
        this.stream = stream;
    }

    public String getPrompt() {
        return prompt;
    }

    public void setPrompt(String prompt) {
        this.prompt = prompt;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public Double getTemperature() {
        return temperature;
    }

    public void setTemperature(Double temperature) {
        this.temperature = temperature;
    }

    public Integer getMaxTokens() {
        return maxTokens;
    }

    public void setMaxTokens(Integer maxTokens) {
        this.maxTokens = maxTokens;
    }

    public Boolean getStream() {
        return stream;
    }

    public void setStream(Boolean stream) {
        this.stream = stream;
    }
}