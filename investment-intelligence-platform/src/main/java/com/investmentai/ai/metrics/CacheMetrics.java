package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.concurrent.atomic.AtomicLong;

@Getter
@Component
public class CacheMetrics {

    private final AtomicLong hits = new AtomicLong();

    private final AtomicLong misses = new AtomicLong();

    public void hit(){

        hits.incrementAndGet();

    }

    public void miss(){

        misses.incrementAndGet();

    }

     public void incrementHit() {
        hit();
    }

    public void incrementMiss() {
        miss();
    }

    public double hitRate(){

        long total = hits.get()+misses.get();

        if(total==0){

            return 0;

        }

        return total == 0
       ? 0.0
       : (hits.get() * 100.0) / total;

    }

}