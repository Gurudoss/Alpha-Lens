package com.investmentai.research.controller;

import com.investmentai.research.dto.request.CreateResearchRequest;
import com.investmentai.research.dto.response.ResearchResponse;
import com.investmentai.research.service.ResearchService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/research")
@RequiredArgsConstructor
public class ResearchController {

    private final ResearchService researchService;

    @PostMapping
    public ResponseEntity<ResearchResponse> create(
            @Valid @RequestBody CreateResearchRequest request) {

        return ResponseEntity.ok(
                researchService.create(request)
        );
    }

    @GetMapping
    public ResponseEntity<List<ResearchResponse>> getMyResearch() {

        return ResponseEntity.ok(
                researchService.getMyResearch()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResearchResponse> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                researchService.getById(id)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id) {

        researchService.delete(id);

        return ResponseEntity.noContent().build();
    }
}