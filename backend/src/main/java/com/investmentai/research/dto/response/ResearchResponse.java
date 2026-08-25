package com.investmentai.research.dto.response;

import com.investmentai.research.entity.Research;

import java.time.LocalDateTime;

public record ResearchResponse(
        Long id,
        String symbol,
        String companyName,
        String exchange,
        String analysisType,
        String summary,
        String financialAnalysis,
        String newsAnalysis,
        String riskAnalysis,
        String opportunityAnalysis,
        String recommendation,
        Double confidenceScore,
        LocalDateTime createdAt
) {

    public static ResearchResponse from(Research research) {
        return new ResearchResponse(
                research.getId(),
                research.getSymbol(),
                research.getCompanyName(),
                research.getExchange(),
                research.getAnalysisType(),
                research.getSummary(),
                research.getFinancialAnalysis(),
                research.getNewsAnalysis(),
                research.getRiskAnalysis(),
                research.getOpportunityAnalysis(),
                research.getRecommendation(),
                research.getConfidenceScore(),
                research.getCreatedAt()
        );
    }
}