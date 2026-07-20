package com.investmentai.ai.service;

import com.investmentai.ai.dto.request.CompanyAnalysisRequest;
import com.investmentai.ai.dto.response.CompanyAnalysisResponse;

public interface CompanyAnalysisService {

    CompanyAnalysisResponse analyze(CompanyAnalysisRequest request);
    void analyzeCompanies();
}