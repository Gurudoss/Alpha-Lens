package com.investmentai.ai.router;

import com.investmentai.ai.enums.AIProviderType;
import org.springframework.stereotype.Component;

@Component
public class ModelRouter {

    public String routeModel(RoutingContext context) {

        AIProviderType provider = context.getProvider();

        if (provider == null) {
            provider = AIProviderType.OPENAI;
        }

        return switch (provider) {

            case OPENAI -> "gpt-4.1";

            case GEMINI -> "gemini-2.5-pro";

            case CLAUDE -> "claude-opus-4";

            case OLLAMA -> "llama3.1";

        };

    }

}