package com.investmentai.ai.controller;

import com.investmentai.ai.dto.request.AIChatRequest;
import com.investmentai.ai.dto.response.AIChatResponse;
import com.investmentai.ai.service.AIChatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai/chat")
@RequiredArgsConstructor
public class AIChatController {

    private final AIChatService aiChatService;

    @PostMapping
    public ResponseEntity<AIChatResponse> chat(
            @Valid
            @RequestBody AIChatRequest request) {

        AIChatResponse response =
                aiChatService.chat(request);

        return ResponseEntity.ok(response);
    }

}