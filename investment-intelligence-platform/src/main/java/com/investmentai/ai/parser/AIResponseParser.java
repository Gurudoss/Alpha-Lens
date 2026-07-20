package com.investmentai.ai.parser;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.investmentai.ai.exception.AIParsingException;
import com.investmentai.ai.exception.AIValidationException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AIResponseParser {

    private final ObjectMapper objectMapper;

    public <T> T parse(String response, Class<T> clazz) {

        if (response == null) {
            throw new AIValidationException("AI response cannot be null.");
        }

        if (response.isBlank()) {
            throw new AIValidationException("AI response cannot be empty.");
        }

        try {
            return objectMapper.readValue(response, clazz);
        } catch (Exception ex) {
            throw new AIParsingException(
                    "Failed to parse AI response into " + clazz.getSimpleName(),
                    ex
            );
        }
    }
}