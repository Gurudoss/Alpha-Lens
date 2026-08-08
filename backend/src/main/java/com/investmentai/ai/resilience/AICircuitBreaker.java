package com.investmentai.ai.resilience;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;

@Component
public class AICircuitBreaker {

    private final Map<String, Integer> failures = new ConcurrentHashMap<>();

    private static final int FAILURE_THRESHOLD = 3;

    public boolean isAvailable(String provider) {
        return failures.getOrDefault(provider, 0) < FAILURE_THRESHOLD;
    }

    public void recordSuccess(String provider) {
        failures.put(provider, 0);
    }

    public void recordFailure(String provider) {
        failures.merge(provider, 1, Integer::sum);
    }

}