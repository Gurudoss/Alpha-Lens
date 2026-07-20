package com.investmentai.ai.client;

import com.investmentai.ai.dto.request.AIRequest;
import com.investmentai.ai.dto.response.AIResponse;

public interface AIClient {

    AIResponse chat(AIRequest request);

}