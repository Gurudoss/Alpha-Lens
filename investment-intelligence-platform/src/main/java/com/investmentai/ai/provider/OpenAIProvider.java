package com.investmentai.ai.provider;

import org.springframework.stereotype.Component;

@Component
public class OpenAIProvider implements AIProvider {

    @Override
    public String getProviderName() {
        return "OPENAI";
    }

    @Override
    public String chat(String prompt) {
        throw new UnsupportedOperationException("OpenAI provider not configured.");
    }

    @Override
    public String summarize(String text) {
        throw new UnsupportedOperationException("OpenAI provider not configured.");
    }

    @Override
    public String analyze(String prompt) {
        throw new UnsupportedOperationException("OpenAI provider not configured.");
    }

    @Override
    public boolean isAvailable() {
        return false;
    }
}