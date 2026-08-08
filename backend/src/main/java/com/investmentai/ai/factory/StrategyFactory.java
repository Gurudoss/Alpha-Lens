package com.investmentai.ai.factory;

import com.investmentai.ai.router.ProviderSelectionStrategy;
import com.investmentai.ai.router.strategy.CostStrategy;
import com.investmentai.ai.router.strategy.FailoverStrategy;
import com.investmentai.ai.router.strategy.HybridStrategy;
import com.investmentai.ai.router.strategy.LatencyStrategy;
import com.investmentai.ai.enums.RoutingStrategyType;
import org.springframework.stereotype.Component;

@Component
public class StrategyFactory {

    private final CostStrategy costStrategy;
    private final LatencyStrategy latencyStrategy;
    private final FailoverStrategy failoverStrategy;
    private final HybridStrategy hybridStrategy;

    public StrategyFactory(
            CostStrategy costStrategy,
            LatencyStrategy latencyStrategy,
            FailoverStrategy failoverStrategy,
            HybridStrategy hybridStrategy) {

        this.costStrategy = costStrategy;
        this.latencyStrategy = latencyStrategy;
        this.failoverStrategy = failoverStrategy;
        this.hybridStrategy = hybridStrategy;
    }

    public ProviderSelectionStrategy getStrategy(RoutingStrategyType strategyType) {

        return switch (strategyType) {

            case COST -> costStrategy;

            case LATENCY -> latencyStrategy;

            case FAILOVER -> failoverStrategy;

            case HYBRID -> hybridStrategy;

        };

    }

}