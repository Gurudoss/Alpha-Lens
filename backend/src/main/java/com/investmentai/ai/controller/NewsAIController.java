package com.investmentai.ai.controller;

import com.investmentai.ai.dto.request.NewsAnalysisRequest;
import com.investmentai.ai.dto.response.NewsAnalysisResponse;
import com.investmentai.ai.service.NewsAnalysisService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai/news")
@RequiredArgsConstructor
public class NewsAIController {

    private final NewsAnalysisService newsAnalysisService;

    @PostMapping("/analysis")
    public ResponseEntity<NewsAnalysisResponse> analyze(

            @Valid
            @RequestBody NewsAnalysisRequest request) {

        NewsAnalysisResponse response =
                newsAnalysisService.analyze(request);

        return ResponseEntity.ok(response);

    }

}