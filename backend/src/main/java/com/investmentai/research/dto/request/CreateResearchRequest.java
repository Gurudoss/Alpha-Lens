package com.investmentai.research.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateResearchRequest(

        @NotBlank
        @Size(max = 20)
        String symbol,

        @Size(max = 100)
        String companyName,

        @Size(max = 30)
        String exchange,

        @Size(max = 30)
        String analysisType,

        String summary,

        String financialAnalysis,

        String newsAnalysis,

        String riskAnalysis,

        String opportunityAnalysis,

        String recommendation,

        Double confidenceScore
) {}