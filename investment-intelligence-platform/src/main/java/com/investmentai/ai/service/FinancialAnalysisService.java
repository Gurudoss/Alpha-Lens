package com.investmentai.ai.service;

import com.investmentai.ai.dto.request.FinancialAnalysisRequest;
import com.investmentai.ai.dto.response.FinancialAnalysisResponse;

public interface FinancialAnalysisService {

    FinancialAnalysisResponse analyze(
            FinancialAnalysisRequest request
    );

}