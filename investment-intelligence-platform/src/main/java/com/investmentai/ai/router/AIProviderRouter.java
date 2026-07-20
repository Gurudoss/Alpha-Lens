package com.investmentai.ai.router;

import com.investmentai.ai.enums.AIProviderType;
import org.springframework.stereotype.Component;

@Component
public class AIProviderRouter {

    public AIProviderType route(String provider) {

        if (provider == null || provider.isBlank()) {
            return AIProviderType.OPENAI;
        }

        return AIProviderType.valueOf(
                provider.trim().toUpperCase()
        );

    }

}