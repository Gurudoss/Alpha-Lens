package com.investmentai.ai.parser;

import org.springframework.stereotype.Component;
import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class OllamaResponseParser extends AIResponseParser {

    public OllamaResponseParser(ObjectMapper objectMapper) {
        super(objectMapper);
    }

    @Override
    public <T> T parse(String response, Class<T> clazz) {
        return super.parse(response, clazz);
    }

    

}