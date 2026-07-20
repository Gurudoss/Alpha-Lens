package com.investmentai.ai.factory;

import com.investmentai.ai.enums.AITaskType;
import com.investmentai.ai.prompt.CompanyPromptBuilder;
import com.investmentai.ai.prompt.FinancialPromptBuilder;
import com.investmentai.ai.prompt.NewsPromptBuilder;
import com.investmentai.ai.prompt.PromptBuilder;
import org.springframework.stereotype.Component;

@Component
public class PromptFactory {

    private final CompanyPromptBuilder companyPromptBuilder;
    private final FinancialPromptBuilder financialPromptBuilder;
    private final NewsPromptBuilder newsPromptBuilder;

    public PromptFactory(
            CompanyPromptBuilder companyPromptBuilder,
            FinancialPromptBuilder financialPromptBuilder,
            NewsPromptBuilder newsPromptBuilder) {

        this.companyPromptBuilder = companyPromptBuilder;
        this.financialPromptBuilder = financialPromptBuilder;
        this.newsPromptBuilder = newsPromptBuilder;
    }

    public PromptBuilder getPromptBuilder(AITaskType taskType) {

        return switch (taskType) {

            case COMPANY_ANALYSIS -> companyPromptBuilder;

            case FINANCIAL_ANALYSIS -> financialPromptBuilder;

            case NEWS_ANALYSIS -> newsPromptBuilder;

            default -> companyPromptBuilder;

        };

    }

}