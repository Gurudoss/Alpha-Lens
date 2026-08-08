package com.investmentai.ai.resilience;

import com.investmentai.ai.enums.AIProviderType;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class ProviderHealthChecker {

    private final Map<AIProviderType, Boolean> providerHealth =
            new ConcurrentHashMap<>();

    public ProviderHealthChecker() {

        for (AIProviderType provider : AIProviderType.values()) {
            providerHealth.put(provider, true);
        }

    }

    public boolean isHealthy(AIProviderType provider) {
        return providerHealth.getOrDefault(provider, false);
    }

    public void markHealthy(AIProviderType provider) {
        providerHealth.put(provider, true);
    }

    public void markUnhealthy(AIProviderType provider) {
        providerHealth.put(provider, false);
    }

}