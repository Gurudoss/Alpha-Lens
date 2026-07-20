package com.investmentai.ai.service.impl;

import com.investmentai.ai.dto.request.FinancialAnalysisRequest;
import com.investmentai.ai.dto.response.FinancialAnalysisResponse;
import com.investmentai.ai.service.AIService;
import com.investmentai.ai.service.FinancialAnalysisService;
import com.investmentai.ai.service.PromptService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.Collections;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FinancialAnalysisServiceImpl
        implements FinancialAnalysisService {

    private final AIService aiService;

    private final PromptService promptService;

    @Override
    public FinancialAnalysisResponse analyze(
            FinancialAnalysisRequest request) {

        String prompt =
                promptService.buildFinancialPrompt(request);

        String analysis =
                aiService.chat(prompt);

        return new FinancialAnalysisResponse(

                request.symbol(),

                request.companyName(),

                request.exchange(),

                request.years(),

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                null,

                analysis,

                "",

                "",

                "",

                "",

                "",

                "",

                Collections.emptyList(),
Collections.emptyList(),
Collections.emptyList(),
Collections.emptyList(),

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