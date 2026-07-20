package com.investmentai.ai.mapper;

import com.investmentai.ai.dto.response.AIChatResponse;
import org.springframework.stereotype.Component;

@Component
public class AIChatMapper {

    public AIChatResponse map(String aiResponse,
                              String provider,
                              String model,
                              long responseTime) {

        return AIChatResponse.builder()
                .provider(provider)
                .model(model)
                .response(aiResponse)
                .responseTime(responseTime)
                .success(true)
                .build();
    }

}