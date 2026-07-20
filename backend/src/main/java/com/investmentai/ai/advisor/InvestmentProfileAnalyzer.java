package com.investmentai.ai.advisor;

import org.springframework.stereotype.Component;

@Component
public class InvestmentProfileAnalyzer {

    public String analyzeProfile(

            double riskScore,
            double growthScore,
            double dividendScore,
            int investmentYears) {

        if (growthScore >= 80 &&
                riskScore >= 70 &&
                investmentYears >= 10) {

            return "HIGH GROWTH LONG-TERM PROFILE";
        }

        if (growthScore >= 65 &&
                riskScore >= 40 &&
                riskScore < 70) {

            return "BALANCED GROWTH PROFILE";
        }

        if (dividendScore >= 70 &&
                riskScore < 40) {

            return "INCOME & STABILITY PROFILE";
        }

        if (investmentYears < 3) {

            return "SHORT-TERM PROFILE";
        }

        return "MODERATE LONG-TERM PROFILE";
    }

    public String determineGrowthPotential(double growthScore) {

        if (growthScore >= 85) {
            return "VERY HIGH";
        }

        if (growthScore >= 70) {
            return "HIGH";
        }

        if (growthScore >= 50) {
            return "MEDIUM";
        }

        if (growthScore >= 30) {
            return "LOW";
        }

        return "VERY LOW";
    }

    public String determineIncomePotential(double dividendScore) {

        if (dividendScore >= 80) {
            return "VERY HIGH";
        }

        if (dividendScore >= 65) {
            return "HIGH";
        }

        if (dividendScore >= 45) {
            return "MEDIUM";
        }

        if (dividendScore >= 25) {
            return "LOW";
        }

        return "VERY LOW";
    }

    public String determineInvestmentHorizon(int years) {

        if (years >= 10) {
            return "LONG TERM";
        }

        if (years >= 5) {
            return "MEDIUM TERM";
        }

        return "SHORT TERM";
    }

}