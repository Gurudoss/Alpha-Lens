package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.concurrent.atomic.AtomicLong;

@Getter
@Component
public class RateLimitMetrics {

    private final AtomicLong totalRateLimitHits =
            new AtomicLong();

    public void increment(){

        totalRateLimitHits.incrementAndGet();

    }

}