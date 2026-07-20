package com.investmentai.ai.service.impl;

import com.investmentai.ai.dto.request.CompanyAnalysisRequest;
import com.investmentai.ai.dto.request.FinancialAnalysisRequest;
import com.investmentai.ai.dto.request.NewsAnalysisRequest;
import com.investmentai.ai.service.PromptService;
import org.springframework.stereotype.Service;

@Service
public class PromptServiceImpl implements PromptService {

    @Override
    public String buildCompanyPrompt(CompanyAnalysisRequest request) {

        return """
                Analyze the following company.

                Symbol: %s
                Company: %s
                Exchange: %s

                Include:

                1. Business Summary
                2. Strengths
                3. Weaknesses
                4. Risks
                5. Opportunities

                Return concise professional analysis.
                """
                .formatted(
                        request.symbol(),
                        request.companyName(),
                        request.exchange()
                );
    }

    @Override
    public String buildFinancialPrompt(FinancialAnalysisRequest request) {

        return """
                Analyze financial statements of %s
                Last %d years.
                Explain profitability,
                liquidity,
                leverage,
                growth.
                """
                .formatted(
                        request.companyName(),
                        request.years()
                );
    }

    @Override
    public String buildNewsPrompt(NewsAnalysisRequest request) {

        return """
                Analyze latest news for %s

                Detect

                Positive News

                Negative News

                Risks

                Opportunities

                Market Impact
                """
                .formatted(request.companyName());
    }

    @Override
    public String optimize(String prompt) {

        return prompt
                .replaceAll("\\s+", " ")
                .trim();
    }

}