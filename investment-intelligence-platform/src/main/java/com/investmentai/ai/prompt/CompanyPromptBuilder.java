package com.investmentai.ai.prompt;

import com.investmentai.ai.dto.request.CompanyAnalysisRequest;
import org.springframework.stereotype.Component;
import com.investmentai.ai.dto.request.AIRequest;

@Component
public class CompanyPromptBuilder implements PromptBuilder {

    public String build(CompanyAnalysisRequest request) {

        StringBuilder prompt = new StringBuilder();

        prompt.append(SystemPrompt.COMPANY_ANALYST);

        prompt.append("\n\nSymbol: ").append(request.symbol());

        prompt.append("\n\nCompany Name: ").append(request.companyName());

        prompt.append("\n\nExchange: ").append(request.exchange());

        prompt.append("\n\nCountry: ").append(request.country());

        prompt.append("\n\nAnalysisType ").append(request.analysisType());

        prompt.append("\n\nInclude Financials: ").append(request.includeFinancials());

        prompt.append("\n\nInclude News: ").append(request.includeNews());

        prompt.append("\n\nInclude Risk: ").append(request.includeRisk());

        prompt.append("\n\nInclude Competitors: ").append(request.includeCompetitors());

        prompt.append("\n\nFinancial Years: ").append(request.financialYears());

        prompt.append("\n\nProvider: ").append(request.provider());

        prompt.append("\n\nModel: ").append(request.model());



        prompt.append("");


        return prompt.toString();

    }
   @Override
    public String buildPrompt(AIRequest request) {
        // Build company analysis prompt
        return "...";
    }

}