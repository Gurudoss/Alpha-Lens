package com.investmentai.ai.parser;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.investmentai.ai.exception.AIParsingException;
import com.investmentai.ai.exception.AIValidationException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class JsonResponseParser {

    private final ObjectMapper objectMapper;

    public JsonNode parse(String json) {

        if (json == null) {
            throw new AIValidationException(
                    "JSON response cannot be null."
            );
        }

        if (json.isBlank()) {
            throw new AIValidationException(
                    "JSON response cannot be empty."
            );
        }

        try {

            return objectMapper.readTree(json);

        } catch (Exception ex) {

            throw new AIParsingException(
                    "Invalid JSON response received from AI.",
                    ex
            );

        }

    }

}