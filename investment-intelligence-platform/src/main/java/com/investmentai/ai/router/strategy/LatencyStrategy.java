package com.investmentai.ai.router.strategy;

import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.router.ProviderSelectionStrategy;
import com.investmentai.ai.router.RoutingContext;
import org.springframework.stereotype.Component;

@Component
public class LatencyStrategy implements ProviderSelectionStrategy {

    @Override
    public AIProviderType selectProvider(RoutingContext context) {

        if (context.isLowLatency()) {
            return AIProviderType.GEMINI;
        }

        return AIProviderType.OPENAI;

    }

}