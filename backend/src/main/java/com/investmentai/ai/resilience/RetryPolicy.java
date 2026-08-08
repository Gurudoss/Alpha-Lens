package com.investmentai.ai.resilience;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.function.Supplier;

@Slf4j
@Component
@RequiredArgsConstructor
public class RetryPolicy {

    public <T> T execute(Supplier<T> supplier,
                         int maxRetries) {

        RuntimeException lastException = null;

        for (int i = 1; i <= maxRetries; i++) {

            try {

                return supplier.get();

            } catch (RuntimeException ex) {

                lastException = ex;

                log.warn("Retry {} failed : {}",
                        i,
                        ex.getMessage());

            }

        }

        throw lastException;

    }

}