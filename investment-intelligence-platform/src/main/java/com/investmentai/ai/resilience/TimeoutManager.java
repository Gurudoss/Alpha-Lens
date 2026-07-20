package com.investmentai.ai.resilience;

import org.springframework.stereotype.Component;

import java.time.Duration;

@Component
public class TimeoutManager {

    private static final Duration DEFAULT_TIMEOUT =
            Duration.ofSeconds(30);

    public Duration getTimeout() {

        return DEFAULT_TIMEOUT;

    }

}