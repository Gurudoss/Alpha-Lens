package com.investmentai.ai.prompt;

import org.springframework.stereotype.Component;
import com.investmentai.ai.dto.request.AIRequest;

import java.math.BigDecimal;
import java.util.List;

@Component
public class PortfolioPromptBuilder implements PromptBuilder {

    public String build(List<String> holdings,
                        BigDecimal totalInvestment,
                        String investmentGoal,
                        String riskProfile) {

        StringBuilder prompt = new StringBuilder();

        prompt.append("""
                You are a Senior Portfolio Manager and CFA Charterholder.

                Analyze the portfolio.

                Include:

                1. Diversification
                2. Sector Allocation
                3. Geographic Exposure
                4. Concentration Risk
                5. Strengths
                6. Weaknesses
                7. Suggestions
                8. Risk Score (0-100)
                9. Opportunity Score (0-100)
                10. Final Recommendation

                Return a professional investment report.
                """);

        prompt.append("\n\nInvestment Goal: ")
                .append(investmentGoal);

        prompt.append("\nRisk Profile: ")
                .append(riskProfile);

        prompt.append("\nTotal Investment: ")
                .append(totalInvestment);

        prompt.append("\n\nPortfolio Holdings:\n");

        for (String company : holdings) {
            prompt.append("- ")
                    .append(company)
                    .append("\n");
        }

        return prompt.toString();
    }

    public String buildPrompt(AIRequest request) {
        // Build portfolio analysis prompt
        return "...";
    }
}