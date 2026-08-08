package com.investmentai.ai.util;

import org.springframework.stereotype.Component;

@Component
public class TokenEstimator {

    /**
     * Rough estimation:
     * 1 token ≈ 4 characters (English)
     */

    public int estimate(String text) {

        if (text == null || text.isBlank()) {
            return 0;
        }

        return (int) Math.ceil(text.length() / 4.0);
    }

    public boolean exceedsLimit(String text, int maxTokens) {

        return estimate(text) > maxTokens;
    }

}