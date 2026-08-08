package com.investmentai.ai.resilience;

import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RateLimitManager {

    private static final int MAX_REQUESTS_PER_MINUTE = 60;

    private final Map<String, Integer> requestCount =
            new ConcurrentHashMap<>();

    private final Map<String, Long> requestWindow =
            new ConcurrentHashMap<>();

    public synchronized boolean allowRequest(String provider) {

        long currentMinute = Instant.now().getEpochSecond() / 60;

        requestWindow.putIfAbsent(provider, currentMinute);
        requestCount.putIfAbsent(provider, 0);

        if (!requestWindow.get(provider).equals(currentMinute)) {

            requestWindow.put(provider, currentMinute);
            requestCount.put(provider, 0);

        }

        int count = requestCount.get(provider);

        if (count >= MAX_REQUESTS_PER_MINUTE) {
            return false;
        }

        requestCount.put(provider, count + 1);

        return true;

    }

}