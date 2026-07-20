package com.investmentai.ai.provider;

import org.springframework.stereotype.Component;

@Component
public class ClaudeProvider implements AIProvider {

    @Override
    public String getProviderName() {
        return "CLAUDE";
    }

    @Override
    public String chat(String prompt) {
        throw new UnsupportedOperationException("Claude provider not configured.");
    }

    @Override
    public String summarize(String text) {
        throw new UnsupportedOperationException("Claude provider not configured.");
    }

    @Override
    public String analyze(String prompt) {
        throw new UnsupportedOperationException("Claude provider not configured.");
    }

    @Override
    public boolean isAvailable() {
        return false;
    }
}