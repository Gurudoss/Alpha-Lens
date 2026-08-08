package com.investmentai.ai.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record NewsAnalysisRequest(

        @NotBlank(message = "Company symbol is required")
        @Size(max = 20)
        String symbol,

        @Size(max = 100)
        String companyName,

        @Size(max = 30)
        String exchange,

        @Min(1)
        @Max(30)
        Integer days,

        @Min(1)
        @Max(100)
        Integer maxArticles,

        boolean summarize,

        boolean sentiment,

        boolean riskAnalysis,

        boolean opportunityAnalysis,

        boolean timeline,

        @Size(max = 100)
        String model,

        @Size(max = 50)
        String provider

) {}