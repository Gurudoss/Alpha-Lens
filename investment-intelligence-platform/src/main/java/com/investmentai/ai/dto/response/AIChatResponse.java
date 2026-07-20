package com.investmentai.ai.dto.response;

import java.time.LocalDateTime;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Builder


public class AIChatResponse {

    private String provider;

    private String model;

    private String prompt;

    private String response;

    private boolean success;

    private Long responseTime;

    private Integer promptTokens;

    private Integer completionTokens;

    private Integer totalTokens;

    private LocalDateTime generatedAt;

    public AIChatResponse() {
    }

    public AIChatResponse(String provider,
                          String model,
                          String prompt,
                          String response,
                            boolean success,
                          Long responseTime,
                          Integer promptTokens,
                          Integer completionTokens,
                          Integer totalTokens,
                          LocalDateTime generatedAt) {

        this.provider = provider;
        this.model = model;
        this.prompt = prompt;
        this.response = response;
        this.success = success;
        this.responseTime = responseTime;
        this.promptTokens = promptTokens;
        this.completionTokens = completionTokens;
        this.totalTokens = totalTokens;
        this.generatedAt = generatedAt;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public String getPrompt() {
        return prompt;
    }

    public void setPrompt(String prompt) {
        this.prompt = prompt;
    }

    public String getResponse() {
        return response;
    }

    public void setResponse(String response) {
        this.response = response;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public Long getResponseTime() {
        return responseTime;
    }

    public void setResponseTime(Long responseTime) {
        this.responseTime = responseTime;
    }

    public Integer getPromptTokens() {
        return promptTokens;
    }

    public void setPromptTokens(Integer promptTokens) {
        this.promptTokens = promptTokens;
    }

    public Integer getCompletionTokens() {
        return completionTokens;
    }

    public void setCompletionTokens(Integer completionTokens) {
        this.completionTokens = completionTokens;
    }

    public Integer getTotalTokens() {
        return totalTokens;
    }

    public void setTotalTokens(Integer totalTokens) {
        this.totalTokens = totalTokens;
    }

    public LocalDateTime getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;
    }
}