package com.investmentai.ai.parser;

import com.investmentai.ai.exception.AIValidationException;
import org.springframework.stereotype.Component;

@Component
public class AIResponseValidator {

    private static final int MIN_RESPONSE_LENGTH = 10;
    private static final int MAX_RESPONSE_LENGTH = 500_000;

    public void validate(String response) {

        if (response == null) {
            throw new AIValidationException("AI response cannot be null.");
        }

        if (response.isBlank()) {
            throw new AIValidationException("AI response cannot be empty.");
        }

        if (response.length() < MIN_RESPONSE_LENGTH) {
            throw new AIValidationException(
                    "AI response is too short."
            );
        }

        if (response.length() > MAX_RESPONSE_LENGTH) {
            throw new AIValidationException(
                    "AI response exceeds the maximum allowed size."
            );
        }

        String trimmed = response.trim().toLowerCase();

        if (trimmed.startsWith("<html")
                || trimmed.startsWith("<!doctype html")) {

            throw new AIValidationException(
                    "Received HTML instead of an AI response."
            );
        }

    }

}