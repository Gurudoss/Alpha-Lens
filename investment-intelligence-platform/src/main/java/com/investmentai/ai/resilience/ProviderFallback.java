package com.investmentai.ai.resilience;

import com.investmentai.ai.enums.AIProviderType;
import org.springframework.stereotype.Component;

@Component
public class ProviderFallback {

    public AIProviderType fallback(AIProviderType provider) {

        return switch (provider) {

            case OPENAI -> AIProviderType.GEMINI;

            case GEMINI -> AIProviderType.CLAUDE;

            case CLAUDE -> AIProviderType.OLLAMA;

            default -> AIProviderType.OPENAI;

        };

    }

}