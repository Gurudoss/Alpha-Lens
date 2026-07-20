package com.investmentai.ai.controller;

import com.investmentai.ai.service.AIService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
public class HealthAIController {

    private final AIService aiService;

    @GetMapping("/health")
    public ResponseEntity<String> health() {

        if (aiService.isAvailable()) {
            return ResponseEntity.ok("AI Provider Available");
        }

        return ResponseEntity.internalServerError()
                .body("AI Provider Unavailable");
    }

}