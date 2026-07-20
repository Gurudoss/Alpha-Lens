package com.investmentai.ai.validator;

import org.springframework.stereotype.Component;

@Component
public class ResponseValidator {

    public void validate(String response) {

        if (response == null) {
            throw new IllegalArgumentException("AI response is null.");
        }

        if (response.isBlank()) {
            throw new IllegalArgumentException("AI response is empty.");
        }

        if (response.length() < 20) {
            throw new IllegalArgumentException("AI response is too short.");
        }

    }

}