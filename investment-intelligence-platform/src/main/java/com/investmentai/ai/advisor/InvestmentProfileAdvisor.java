package com.investmentai.ai.advisor;

import org.springframework.stereotype.Component;

import com.investmentai.ai.dto.request.AIRequest;
import com.investmentai.ai.dto.response.AIResponse;

@Component
public class InvestmentProfileAdvisor {

    public AIResponse analyze(AIRequest request) {

        AIResponse response = new AIResponse();

        response.setTitle("Investment Profile");

        response.setSummary(
                "Investment profile analysis is not implemented yet."
        );

        return response;

    }

}