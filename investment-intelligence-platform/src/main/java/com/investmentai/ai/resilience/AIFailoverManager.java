package com.investmentai.ai.resilience;

import com.investmentai.ai.enums.AIProviderType;
import org.springframework.stereotype.Component;

@Component
public class AIFailoverManager {

    public AIProviderType getFailoverProvider(AIProviderType provider) {

        if (provider == null) {
            return AIProviderType.OPENAI;
        }

        return switch (provider) {

            case OPENAI -> AIProviderType.GEMINI;

            case GEMINI -> AIProviderType.CLAUDE;

            case CLAUDE -> AIProviderType.OLLAMA;

            case OLLAMA -> AIProviderType.OPENAI;

        };

    }

}