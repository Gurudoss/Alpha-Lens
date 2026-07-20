package com.investmentai.ai.service;

import com.investmentai.ai.dto.request.CompanyAnalysisRequest;
import com.investmentai.ai.dto.request.FinancialAnalysisRequest;
import com.investmentai.ai.dto.request.NewsAnalysisRequest;

public interface PromptService {

    /**
     * Build a company analysis prompt.
     */
    String buildCompanyPrompt(CompanyAnalysisRequest request);

    /**
     * Build a financial analysis prompt.
     */
    String buildFinancialPrompt(FinancialAnalysisRequest request);

    /**
     * Build a news analysis prompt.
     */
    String buildNewsPrompt(NewsAnalysisRequest request);

    /**
     * Optimize prompt before sending to AI.
     */
    String optimize(String prompt);

}
