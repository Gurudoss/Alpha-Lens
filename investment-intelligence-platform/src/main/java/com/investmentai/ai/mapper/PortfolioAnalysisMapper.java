package com.investmentai.ai.mapper;

import org.springframework.stereotype.Component;
import com.investmentai.ai.model.PortfolioAnalysis;

@Component
public class PortfolioAnalysisMapper {

    public PortfolioAnalysis map(

            String diversification,

            String allocation,

            String strengths,

            String weaknesses,

            String recommendation,

            double riskScore,

            double opportunityScore) {

        return PortfolioAnalysis.builder()
                .diversification(diversification)
                .allocation(allocation)
                .strengths(strengths)
                .weaknesses(weaknesses)
                .recommendation(recommendation)
                .riskScore(riskScore)
                .opportunityScore(opportunityScore)
                .build();

    }

}