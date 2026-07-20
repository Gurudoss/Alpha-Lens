package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Getter
@Component
public class ModelMetrics {

    private final Map<String, AtomicLong> modelCalls =
            new ConcurrentHashMap<>();

    public void increment(String model){

        modelCalls.computeIfAbsent(
                model,
                m -> new AtomicLong()
        ).incrementAndGet();

    }

}