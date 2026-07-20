package com.investmentai.ai.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.investmentai.ai.dto.response.CompanyAnalysisResponse;
import com.investmentai.ai.dto.response.FinancialAnalysisResponse;
import com.investmentai.ai.dto.response.NewsAnalysisResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AIResponseParser {

    private final ObjectMapper objectMapper;

    public CompanyAnalysisResponse parseCompanyResponse(String json) {

        try {
            return objectMapper.readValue(
                    json,
                    CompanyAnalysisResponse.class
            );
        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to parse Company Analysis response",
                    e
            );
        }
    }

    public FinancialAnalysisResponse parseFinancialResponse(String json) {

        try {
            return objectMapper.readValue(
                    json,
                    FinancialAnalysisResponse.class
            );
        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to parse Financial Analysis response",
                    e
            );
        }
    }

    public NewsAnalysisResponse parseNewsResponse(String json) {

        try {
            return objectMapper.readValue(
                    json,
                    NewsAnalysisResponse.class
            );
        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to parse News Analysis response",
                    e
            );
        }
    }

}