package com.investmentai.ai.advisor;

import org.springframework.stereotype.Component;

import com.investmentai.ai.dto.request.AIRequest;
import com.investmentai.ai.dto.response.AIResponse;

@Component
public class InvestmentScoreAdvisor {

    public AIResponse analyze(AIRequest request) {

        AIResponse response = new AIResponse();

        response.setTitle("Investment Score");

        response.setSummary(
                "Investment score analysis is not implemented yet."
        );

        return response;

    }

}