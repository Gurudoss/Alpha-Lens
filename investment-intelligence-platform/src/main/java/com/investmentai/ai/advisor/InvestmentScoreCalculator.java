package com.investmentai.ai.advisor;

import org.springframework.stereotype.Component;

@Component
public class InvestmentScoreCalculator {

    public double calculateInvestmentScore(

            double financialHealthScore,
            double growthScore,
            double valuationScore,
            double newsSentimentScore,
            double riskScore) {

        double score =
                financialHealthScore * 0.30 +
                growthScore * 0.25 +
                valuationScore * 0.20 +
                newsSentimentScore * 0.15 +
                (100 - riskScore) * 0.10;

        return Math.min(Math.max(score, 0), 100);
    }

    public String classifyInvestmentQuality(double score) {

        if (score >= 90) {
            return "EXCELLENT";
        }

        if (score >= 75) {
            return "VERY GOOD";
        }

        if (score >= 60) {
            return "GOOD";
        }

        if (score >= 45) {
            return "AVERAGE";
        }

        if (score >= 30) {
            return "WEAK";
        }

        return "POOR";
    }

    public String confidenceLevel(double score) {

        if (score >= 90) {
            return "VERY HIGH";
        }

        if (score >= 75) {
            return "HIGH";
        }

        if (score >= 60) {
            return "MEDIUM";
        }

        if (score >= 40) {
            return "LOW";
        }

        return "VERY LOW";
    }

}