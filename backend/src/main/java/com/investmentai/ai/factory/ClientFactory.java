package com.investmentai.ai.factory;

import com.investmentai.ai.client.AIClient;
import com.investmentai.ai.client.ClaudeClient;
import com.investmentai.ai.client.GeminiClient;
import com.investmentai.ai.client.OllamaClient;
import com.investmentai.ai.client.OpenAIClient;
import com.investmentai.ai.enums.AIProviderType;
import org.springframework.stereotype.Component;

@Component
public class ClientFactory {

    private final OpenAIClient openAIClient;
    private final GeminiClient geminiClient;
    private final ClaudeClient claudeClient;
    private final OllamaClient ollamaClient;

    public ClientFactory(
            OpenAIClient openAIClient,
            GeminiClient geminiClient,
            ClaudeClient claudeClient,
            OllamaClient ollamaClient) {

        this.openAIClient = openAIClient;
        this.geminiClient = geminiClient;
        this.claudeClient = claudeClient;
        this.ollamaClient = ollamaClient;
    }

    public AIClient getClient(AIProviderType providerType) {

        return switch (providerType) {

            case OPENAI -> openAIClient;

            case GEMINI -> geminiClient;

            case CLAUDE -> claudeClient;

            case OLLAMA -> ollamaClient;

        };

    }

}