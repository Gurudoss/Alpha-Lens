package com.investmentai.ai.factory;

import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.provider.AIProvider;
import com.investmentai.ai.provider.ClaudeProvider;
import com.investmentai.ai.provider.GeminiProvider;
import com.investmentai.ai.provider.OllamaProvider;
import com.investmentai.ai.provider.OpenAIProvider;
import org.springframework.stereotype.Component;

@Component
public class AIProviderFactory {

    private final OpenAIProvider openAIProvider;
    private final GeminiProvider geminiProvider;
    private final ClaudeProvider claudeProvider;
    private final OllamaProvider ollamaProvider;

    public AIProviderFactory(
            OpenAIProvider openAIProvider,
            GeminiProvider geminiProvider,
            ClaudeProvider claudeProvider,
            OllamaProvider ollamaProvider) {

        this.openAIProvider = openAIProvider;
        this.geminiProvider = geminiProvider;
        this.claudeProvider = claudeProvider;
        this.ollamaProvider = ollamaProvider;
    }

    public AIProvider getProvider(AIProviderType providerType) {

        return switch (providerType) {

            case OPENAI -> openAIProvider;

            case GEMINI -> geminiProvider;

            case CLAUDE -> claudeProvider;

            case OLLAMA -> ollamaProvider;

            default -> throw new IllegalArgumentException("Unsupported AI provider type: " + providerType);

        };

    }

}