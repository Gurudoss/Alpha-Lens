package com.investmentai.ai.router;

import com.investmentai.ai.enums.AIProviderType;
import com.investmentai.ai.enums.AITaskType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoutingContext {

    /**
     * Requested provider.
     * Example: OPENAI, GEMINI, CLAUDE, OLLAMA
     */
    private AIProviderType provider;

    /**
     * AI task type.
     * Example: CHAT, COMPANY_ANALYSIS, NEWS_ANALYSIS
     */
    private AITaskType taskType;

    /**
     * User subscription tier.
     * Example: FREE, PRO, ENTERPRISE
     */
    private String userTier;

    /**
     * Estimated input tokens.
     */
    private Integer estimatedTokens;

    /**
     * Whether low latency is required.
     */
    private boolean lowLatency;

    /**
     * Whether low cost is preferred.
     */
    private boolean costOptimized;

}