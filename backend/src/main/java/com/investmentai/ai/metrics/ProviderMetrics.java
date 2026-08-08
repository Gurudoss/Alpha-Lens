package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Getter
@Component
public class ProviderMetrics {

    private final Map<String, AtomicLong> providerCalls =
            new ConcurrentHashMap<>();

    public void increment(String provider){

        providerCalls

                .computeIfAbsent(provider,
                        p->new AtomicLong())

                .incrementAndGet();

    }

}