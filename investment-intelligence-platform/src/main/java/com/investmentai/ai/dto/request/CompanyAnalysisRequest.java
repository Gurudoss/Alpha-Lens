package com.investmentai.ai.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CompanyAnalysisRequest(

        @NotBlank(message = "Company symbol is required")
        @Size(max = 20)
        String symbol,

        @Size(max = 100)
        String companyName,

        @Size(max = 30)
        String exchange,

        @Size(max = 50)
        String country,

        @Size(max = 30)
        String analysisType,

        boolean includeFinancials,

        boolean includeNews,

        boolean includeRisk,

        boolean includeCompetitors,

        @Min(1)
        @Max(10)
        Integer financialYears,

        @Size(max = 100)
        String model,

        @Size(max = 50)
        String provider

) {}