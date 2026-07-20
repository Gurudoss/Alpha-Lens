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
public class RoutingPolicy {

    /**
     * Default provider if no provider is specified.
     */
    private AIProviderType defaultProvider;

    /**
     * Enable automatic failover to another provider.
     */
    private boolean failoverEnabled;

    /**
     * Prefer the lowest-cost provider.
     */
    private boolean costOptimized;

    /**
     * Prefer the lowest-latency provider.
     */
    private boolean lowLatency;

    /**
     * Maximum tokens allowed for a request.
     */
    private Integer maxTokens;

    /**
     * Enable model auto-selection.
     */
    private boolean modelRoutingEnabled;

}