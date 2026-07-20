package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Getter
@Component
public class ErrorMetrics {

    private final Map<String, AtomicLong> errors =
            new ConcurrentHashMap<>();

    public void increment(String errorType){

        errors.computeIfAbsent(
                errorType,
                e -> new AtomicLong()
        ).incrementAndGet();

    }

}