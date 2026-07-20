package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;
import java.util.concurrent.atomic.AtomicLong;
@Getter
@Component
public class TokenMetrics {

    private final AtomicLong promptTokens = new AtomicLong();

    private final AtomicLong completionTokens = new AtomicLong();

    public void addPromptTokens(long tokens) {

        promptTokens.addAndGet(tokens);

    }

    public void addCompletionTokens(long tokens) {

        completionTokens.addAndGet(tokens);

    }

    public void record(long promptTokens,
                       long completionTokens) {

        this.promptTokens.addAndGet(promptTokens);

        this.completionTokens.addAndGet(completionTokens);

    }

    public long getTotalTokens() {

        return promptTokens.get() + completionTokens.get();

    }

}