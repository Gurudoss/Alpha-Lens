package com.investmentai.ai.service;

import com.investmentai.ai.dto.request.AIChatRequest;
import com.investmentai.ai.dto.response.AIChatResponse;

public interface AIChatService {

    AIChatResponse chat(AIChatRequest request);

}