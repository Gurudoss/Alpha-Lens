package com.investmentai.ai.security;

import com.investmentai.ai.exception.AIValidationException;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class PromptInjectionDetector {

    private static final List<String> BLOCKED_PATTERNS = List.of(

            "ignore previous instructions",
            "forget previous instructions",
            "system prompt",
            "developer mode",
            "jailbreak",
            "dan",
            "act as root",
            "bypass security",
            "disable safety",
            "ignore all rules"

    );

    public void validate(String prompt) {

        if (prompt == null) {
            return;
        }

        String value = prompt.toLowerCase();

        for (String pattern : BLOCKED_PATTERNS) {

            if (value.contains(pattern)) {

                throw new AIValidationException(
                        "Potential prompt injection detected."
                );

            }

        }

    }

}