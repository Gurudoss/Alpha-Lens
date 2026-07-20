package com.investmentai.ai.advisor;

import org.springframework.stereotype.Component;

@Component
public class RiskAdvisor {

    public double calculateRiskScore(

            double debtRatio,

            double volatility,

            double beta,

            double liquidityScore) {

        double risk =

                debtRatio * 0.35 +

                volatility * 0.30 +

                beta * 0.20 +

                (100 - liquidityScore) * 0.15;

        return Math.min(risk,100);

    }

    public String classifyRisk(double score){

        if(score>=80) return "VERY HIGH";

        if(score>=60) return "HIGH";

        if(score>=40) return "MEDIUM";

        if(score>=20) return "LOW";

        return "VERY LOW";

    }

}