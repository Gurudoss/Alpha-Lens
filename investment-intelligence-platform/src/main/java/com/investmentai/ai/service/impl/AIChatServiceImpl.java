package com.investmentai.ai.service.impl;

import com.investmentai.ai.dto.request.AIChatRequest;
import com.investmentai.ai.dto.response.AIChatResponse;
import com.investmentai.ai.service.AIChatService;
import com.investmentai.ai.service.AIService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AIChatServiceImpl implements AIChatService {

    private final AIService aiService;

    public AIChatServiceImpl(AIService aiService) {
        this.aiService = aiService;
    }

    @Override
    public AIChatResponse chat(AIChatRequest request) {

        long start = System.currentTimeMillis();

        String result = aiService.chat(request.getPrompt());

        long end = System.currentTimeMillis();

        return new AIChatResponse(
        request.getProvider(),
        request.getModel(),
        request.getPrompt(),
        result,
        true,
        end - start,
        0,
        0,
        0,
        LocalDateTime.now()
);
    }
}