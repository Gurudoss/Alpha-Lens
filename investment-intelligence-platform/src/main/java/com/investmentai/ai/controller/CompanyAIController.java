package com.investmentai.ai.controller;

import com.investmentai.ai.dto.request.CompanyAnalysisRequest;
import com.investmentai.ai.dto.response.CompanyAnalysisResponse;
import com.investmentai.ai.service.CompanyAnalysisService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai/company")
@RequiredArgsConstructor
public class CompanyAIController {

    private final CompanyAnalysisService companyAnalysisService;

    @PostMapping("/analysis")
    public ResponseEntity<CompanyAnalysisResponse> analyze(

            @Valid
            @RequestBody CompanyAnalysisRequest request) {

        CompanyAnalysisResponse response =
                companyAnalysisService.analyze(request);

        return ResponseEntity.ok(response);

    }

}