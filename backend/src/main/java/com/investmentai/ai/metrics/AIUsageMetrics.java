package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.concurrent.atomic.AtomicLong;

@Getter
@Component
public class AIUsageMetrics {

    private final AtomicLong totalRequests = new AtomicLong();

    private final AtomicLong successfulRequests = new AtomicLong();

    private final AtomicLong failedRequests = new AtomicLong();

    public void request() {

        totalRequests.incrementAndGet();

    }

    public void success() {

        successfulRequests.incrementAndGet();

    }

    public void failure() {

        failedRequests.incrementAndGet();

    }

}