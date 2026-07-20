package com.investmentai.ai.prompt;

import com.investmentai.ai.dto.request.AIChatRequest;
import org.springframework.stereotype.Component;

@Component
public class AIChatPromptBuilder {

    public String build(AIChatRequest request) {

        return SystemPrompt.INVESTMENT_ANALYST +

                "\n\nUser Question:\n"

                + request.getPrompt()

                +

                "\n\nProvide a professional answer.";

    }

}