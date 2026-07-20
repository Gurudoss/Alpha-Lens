package com.investmentai.ai.service.impl;

import com.investmentai.ai.dto.request.NewsAnalysisRequest;
import com.investmentai.ai.dto.response.NewsAnalysisResponse;
import com.investmentai.ai.service.AIService;
import com.investmentai.ai.service.NewsAnalysisService;
import com.investmentai.ai.service.PromptService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NewsAnalysisServiceImpl
        implements NewsAnalysisService {

    private final AIService aiService;

    private final PromptService promptService;

    @Override
    public NewsAnalysisResponse analyze(
            NewsAnalysisRequest request) {

        String prompt =
                promptService.buildNewsPrompt(request);

        String result =
                aiService.chat(prompt);

        return new NewsAnalysisResponse(

                request.symbol(),

                request.companyName(),

                request.maxArticles(),

                0,

                0,

                0,

                "",

                result,

                "",

                "",

                "",

                "",

                "",

                List.of(),

                List.of(),

                List.of(),

                List.of(),

                request.provider(),

                request.model(),

                0,

                0,

                0,

                0L,

                LocalDateTime.now()

        );

    }

}