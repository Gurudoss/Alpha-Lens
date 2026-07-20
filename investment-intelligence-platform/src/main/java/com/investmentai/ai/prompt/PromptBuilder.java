package com.investmentai.ai.prompt;

import com.investmentai.ai.dto.request.AIRequest;

public interface PromptBuilder {

    String buildPrompt(AIRequest request);

}