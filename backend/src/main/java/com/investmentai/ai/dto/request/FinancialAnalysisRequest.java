package com.investmentai.ai.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record FinancialAnalysisRequest(

        @NotBlank(message = "Company symbol is required")
        @Size(max = 20)
        String symbol,

        @Size(max = 100)
        String companyName,

        @Size(max = 30)
        String exchange,

        @Min(1)
        @Max(10)
        Integer years,

        boolean incomeStatement,

        boolean balanceSheet,

        boolean cashFlow,

        boolean financialRatios,

        boolean growthAnalysis,

        boolean valuationAnalysis,

        boolean riskAnalysis,

        @Size(max = 100)
        String model,

        @Size(max = 50)
        String provider

) {}