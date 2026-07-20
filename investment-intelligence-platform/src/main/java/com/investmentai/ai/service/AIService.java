package com.investmentai.ai.service;

public interface AIService {

    /**
     * Send a prompt to the configured AI provider.
     */
    String chat(String prompt);

    /**
     * Generate a summary.
     */
    String summarize(String text);

    /**
     * Analyze content.
     */
    String analyze(String prompt);

    /**
     * Check whether the configured AI provider is available.
     */
    boolean isAvailable();

}