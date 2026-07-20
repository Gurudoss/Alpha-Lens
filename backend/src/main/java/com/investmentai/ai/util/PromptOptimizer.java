package com.investmentai.ai.util;

import org.springframework.stereotype.Component;

@Component
public class PromptOptimizer {

    public String optimize(String prompt) {

        if (prompt == null) {
            return "";
        }

        return prompt
                .replaceAll("\\s+", " ")
                .replaceAll("\\n+", "\n")
                .trim();
    }

}