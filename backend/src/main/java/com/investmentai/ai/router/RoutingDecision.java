package com.investmentai.ai.router;

import com.investmentai.ai.enums.AIProviderType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoutingDecision {

    /**
     * Selected AI provider.
     */
    private AIProviderType provider;

    /**
     * Selected model.
     * Example:
     * gpt-4.1
     * gpt-4.1-mini
     * gemini-2.5-pro
     * claude-opus-4
     * llama3.1
     */
    private String model;

    /**
     * Reason for selecting this provider/model.
     */
    private String reason;

    /**
     * Estimated token usage.
     */
    private Integer estimatedTokens;

    /**
     * Estimated request cost.
     */
    private Double estimatedCost;

}