package com.investmentai.ai.router.strategy;

import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.router.ProviderSelectionStrategy;
import com.investmentai.ai.router.RoutingContext;
import org.springframework.stereotype.Component;

@Component
public class FailoverStrategy implements ProviderSelectionStrategy {

    @Override
    public AIProviderType selectProvider(RoutingContext context) {

        AIProviderType provider = context.getProvider();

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