package com.investmentai.ai.prompt;

import com.investmentai.ai.dto.request.FinancialAnalysisRequest;
import org.springframework.stereotype.Component;
import com.investmentai.ai.dto.request.AIRequest;

@Component
public class FinancialPromptBuilder implements PromptBuilder {

    public String build(FinancialAnalysisRequest request) {

        StringBuilder prompt = new StringBuilder();

        prompt.append(SystemPrompt.FINANCIAL_ANALYST);

        prompt.append("\n\nSymbol: ").append(request.symbol());

        prompt.append("\n\nCompany Name: ").append(request.companyName());

        prompt.append("\n\nExchange: ").append(request.exchange());

        prompt.append("\n\nYears: ").append(request.years());

        prompt.append("\n\nIncomeStatement:").append(request.incomeStatement());

        prompt.append("\n\nBalanceSheet:").append(request.balanceSheet());

        prompt.append("\n\nCashFlow:").append(request.cashFlow());

        prompt.append("\n\nFinancialRatios:").append(request.financialRatios());

        prompt.append("\n\nGrowthAnalysis:").append(request.growthAnalysis());

        prompt.append("\n\nValuationAnalysis:").append(request.valuationAnalysis());

        prompt.append("\n\nRiskAnalysis:").append(request.riskAnalysis());

        prompt.append("\n\nProvider: ").append(request.provider());

        prompt.append("\n\nModel: ").append(request.model());



        prompt.append("\n\nPlease provide a detailed financial analysis of the company based on the information provided above.");
        
        prompt.append("\n\nProvide a financial analysis.");

        return prompt.toString();

    }
   @Override
    public String buildPrompt(AIRequest request) {
        return "...";
    }

}