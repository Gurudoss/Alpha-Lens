package com.investmentai.ai.router;

import com.investmentai.ai.enums.AIProviderType;

public interface ProviderSelectionStrategy {

    AIProviderType selectProvider(RoutingContext context);

}