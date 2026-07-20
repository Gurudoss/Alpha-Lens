package com.investmentai.ai.service.impl;

import com.investmentai.ai.dto.request.CompanyAnalysisRequest;
import com.investmentai.ai.dto.response.CompanyAnalysisResponse;
import com.investmentai.ai.service.AIService;
import com.investmentai.ai.service.CompanyAnalysisService;
import com.investmentai.ai.service.PromptService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import lombok.extern.slf4j.Slf4j;

import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class CompanyAnalysisServiceImpl implements CompanyAnalysisService {

    private final AIService aiService;
    private final PromptService promptService;

    @Override
    public CompanyAnalysisResponse analyze(CompanyAnalysisRequest request) {

        String prompt = promptService.buildCompanyPrompt(request);

        String result = aiService.chat(prompt);

        return CompanyAnalysisResponse.builder()
        .symbol(request.symbol())
        .companyName(request.companyName())
        .exchange(request.exchange())
        .sector("")
        .industry("")
        .marketCap("")
        .summary(result)
        .financialAnalysis("")
        .newsAnalysis("")
        .riskAnalysis("")
        .opportunityAnalysis("")
        .recommendation("")
        .confidenceScore(0.0)
        .strengths(List.of())
        .weaknesses(List.of())
        .opportunities(List.of())
        .risks(List.of())
        .provider(request.provider())
        .model(request.model())
        .promptTokens(0)
        .completionTokens(0)
        .totalTokens(0)
        .responseTime(0L)
        .generatedAt(LocalDateTime.now())
        .build();

    }

    @Override
public void analyzeCompanies() {
    log.info("Running scheduled company analysis...");
}

}