package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.concurrent.atomic.AtomicReference;

@Getter
@Component
public class CostMetrics {

    private final AtomicReference<BigDecimal> totalCost =
            new AtomicReference<>(BigDecimal.ZERO);

    public void addCost(BigDecimal cost) {

        totalCost.updateAndGet(current ->
                current.add(cost));

    }

    public BigDecimal getCurrentCost() {

        return totalCost.get();

    }

}