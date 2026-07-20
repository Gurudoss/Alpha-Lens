package com.investmentai.ai.mapper;

import com.investmentai.ai.dto.response.FinancialAnalysisResponse;
import org.springframework.stereotype.Component;

@Component
public class FinancialAnalysisMapper {

    public FinancialAnalysisResponse map(

            String financialSummary,

            String profitabilityAnalysis,

            String liquidityAnalysis,

            String leverageAnalysis,

            String valuationAnalysis,

            String growthAnalysis,

            String aiConclusion) {

        return FinancialAnalysisResponse.builder()
                .financialSummary(financialSummary)
                .profitabilityAnalysis(profitabilityAnalysis)
                .liquidityAnalysis(liquidityAnalysis)
                .leverageAnalysis(leverageAnalysis)
                .valuationAnalysis(valuationAnalysis)
                .growthAnalysis(growthAnalysis)
                .aiConclusion(aiConclusion)
                .build();
    }
}