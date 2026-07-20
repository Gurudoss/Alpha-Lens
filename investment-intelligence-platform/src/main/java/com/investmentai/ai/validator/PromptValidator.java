package com.investmentai.ai.validator;

import org.springframework.stereotype.Component;

@Component
public class PromptValidator {

    private static final int MIN_LENGTH = 5;
    private static final int MAX_LENGTH = 10000;

    public void validate(String prompt) {

        if (prompt == null) {
            throw new IllegalArgumentException("Prompt cannot be null.");
        }

        if (prompt.isBlank()) {
            throw new IllegalArgumentException("Prompt cannot be empty.");
        }

        if (prompt.length() < MIN_LENGTH) {
            throw new IllegalArgumentException("Prompt is too short.");
        }

        if (prompt.length() > MAX_LENGTH) {
            throw new IllegalArgumentException("Prompt exceeds maximum length.");
        }

    }

}