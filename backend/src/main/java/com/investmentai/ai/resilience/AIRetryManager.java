package com.investmentai.ai.resilience;

import org.springframework.stereotype.Component;

@Component
public class AIRetryManager {

    private static final int MAX_RETRIES = 3;

    public boolean shouldRetry(int attempt) {
        return attempt < MAX_RETRIES;
    }

    public int getMaxRetries() {
        return MAX_RETRIES;
    }

    public long getRetryDelay(int attempt) {

        return switch (attempt) {

            case 1 -> 1000L;

            case 2 -> 2000L;

            case 3 -> 4000L;

            default -> 5000L;

        };

    }

}