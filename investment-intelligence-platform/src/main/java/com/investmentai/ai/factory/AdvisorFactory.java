package com.investmentai.ai.factory;

import com.investmentai.ai.advisor.InvestmentProfileAdvisor;
import com.investmentai.ai.advisor.InvestmentScoreAdvisor;
import com.investmentai.ai.advisor.PortfolioAdvisor;
import com.investmentai.ai.advisor.RiskAdvisor;
import com.investmentai.ai.enums.AdvisorType;
import org.springframework.stereotype.Component;

@Component
public class AdvisorFactory {

    private final RiskAdvisor riskAdvisor;
    private final PortfolioAdvisor portfolioAdvisor;
    private final InvestmentScoreAdvisor investmentScoreAdvisor;
    private final InvestmentProfileAdvisor investmentProfileAdvisor;

    public AdvisorFactory(
            RiskAdvisor riskAdvisor,
            PortfolioAdvisor portfolioAdvisor,
            InvestmentScoreAdvisor investmentScoreAdvisor,
            InvestmentProfileAdvisor investmentProfileAdvisor) {

        this.riskAdvisor = riskAdvisor;
        this.portfolioAdvisor = portfolioAdvisor;
        this.investmentScoreAdvisor = investmentScoreAdvisor;
        this.investmentProfileAdvisor = investmentProfileAdvisor;
    }

    public Object getAdvisor(AdvisorType advisorType) {

        return switch (advisorType) {

            case RISK -> riskAdvisor;

            case PORTFOLIO -> portfolioAdvisor;

            case INVESTMENT_SCORE -> investmentScoreAdvisor;

            case INVESTMENT_PROFILE -> investmentProfileAdvisor;

        };

    }

}