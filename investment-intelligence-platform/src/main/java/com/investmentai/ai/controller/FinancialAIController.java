package com.investmentai.ai.controller;

import com.investmentai.ai.dto.request.FinancialAnalysisRequest;
import com.investmentai.ai.dto.response.FinancialAnalysisResponse;
import com.investmentai.ai.service.FinancialAnalysisService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai/financial")
@RequiredArgsConstructor
public class FinancialAIController {

    private final FinancialAnalysisService financialAnalysisService;

    @PostMapping("/analysis")
    public ResponseEntity<FinancialAnalysisResponse> analyze(

            @Valid
            @RequestBody FinancialAnalysisRequest request) {

        FinancialAnalysisResponse response =
                financialAnalysisService.analyze(request);

        return ResponseEntity.ok(response);

    }

}