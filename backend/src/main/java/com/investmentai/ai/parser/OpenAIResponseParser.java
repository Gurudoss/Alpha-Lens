package com.investmentai.ai.parser;

import org.springframework.stereotype.Component;
import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class OpenAIResponseParser extends AIResponseParser {

    public OpenAIResponseParser(ObjectMapper objectMapper) {
        super(objectMapper);
    }

    @Override
    public <T> T parse(String response, Class<T> clazz) {
        return super.parse(response, clazz);
    }

    

}