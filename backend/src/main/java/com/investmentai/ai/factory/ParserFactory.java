package com.investmentai.ai.factory;

import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.parser.AIResponseParser;
import com.investmentai.ai.parser.ClaudeResponseParser;
import com.investmentai.ai.parser.GeminiResponseParser;
import com.investmentai.ai.parser.OllamaResponseParser;
import com.investmentai.ai.parser.OpenAIResponseParser;
import org.springframework.stereotype.Component;

@Component
public class ParserFactory {

    private final OpenAIResponseParser openAIResponseParser;
    private final GeminiResponseParser geminiResponseParser;
    private final ClaudeResponseParser claudeResponseParser;
    private final OllamaResponseParser ollamaResponseParser;

    public ParserFactory(
            OpenAIResponseParser openAIResponseParser,
            GeminiResponseParser geminiResponseParser,
            ClaudeResponseParser claudeResponseParser,
            OllamaResponseParser ollamaResponseParser) {

        this.openAIResponseParser = openAIResponseParser;
        this.geminiResponseParser = geminiResponseParser;
        this.claudeResponseParser = claudeResponseParser;
        this.ollamaResponseParser = ollamaResponseParser;
    }

    public AIResponseParser getParser(AIProviderType providerType) {

        return switch (providerType) {

            case OPENAI -> openAIResponseParser;

            case GEMINI -> geminiResponseParser;

            case CLAUDE -> claudeResponseParser;

            case OLLAMA -> ollamaResponseParser;

        };

    }

}