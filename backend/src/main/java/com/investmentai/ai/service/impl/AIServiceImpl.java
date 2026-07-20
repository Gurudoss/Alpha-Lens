package com.investmentai.ai.service.impl;

import com.investmentai.ai.provider.AIProvider;
import com.investmentai.ai.service.AIService;
import org.springframework.stereotype.Service;

@Service
public class AIServiceImpl implements AIService {

    private final AIProvider aiProvider;

    public AIServiceImpl(AIProvider aiProvider) {
        this.aiProvider = aiProvider;
    }

    @Override
    public String chat(String prompt) {

        if (!aiProvider.isAvailable()) {
            throw new IllegalStateException("AI Provider is unavailable.");
        }

        return aiProvider.chat(prompt);
    }

    @Override
    public String summarize(String text) {

        if (!aiProvider.isAvailable()) {
            throw new IllegalStateException("AI Provider is unavailable.");
        }

        return aiProvider.summarize(text);
    }

    @Override
    public String analyze(String prompt) {

        if (!aiProvider.isAvailable()) {
            throw new IllegalStateException("AI Provider is unavailable.");
        }

        return aiProvider.analyze(prompt);
    }

    @Override
    public boolean isAvailable() {
        return aiProvider.isAvailable();
    }
}