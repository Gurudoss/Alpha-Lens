package com.investmentai.ai.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PortfolioAnalysis {

    private String diversification;
    private String allocation;
    private String strengths;
    private String weaknesses;
    private String recommendation;
    private double riskScore;
    private double opportunityScore;

}