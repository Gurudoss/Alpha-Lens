package com.investmentai.ai.service;

import com.investmentai.ai.dto.request.NewsAnalysisRequest;
import com.investmentai.ai.dto.response.NewsAnalysisResponse;

public interface NewsAnalysisService {

    NewsAnalysisResponse analyze(
            NewsAnalysisRequest request
    );

}