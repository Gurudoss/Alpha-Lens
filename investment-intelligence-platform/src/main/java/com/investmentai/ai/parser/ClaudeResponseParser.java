package com.investmentai.ai.parser;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;

@Component
public class ClaudeResponseParser extends AIResponseParser {

    public ClaudeResponseParser(ObjectMapper objectMapper) {
        super(objectMapper);
    }

    @Override
    public <T> T parse(String response, Class<T> clazz) {
        return super.parse(response, clazz);
    }
}