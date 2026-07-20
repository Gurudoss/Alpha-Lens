package com.investmentai.ai.metrics;

import lombok.Getter;
import org.springframework.stereotype.Component;

@Getter
@Component
public class ResponseTimeMetrics {

    private long totalResponseTime;

    private long requestCount;

    public synchronized void record(long milliseconds){

        totalResponseTime += milliseconds;

        requestCount++;

    }

    public synchronized long average(){

        if(requestCount==0){

            return 0;

        }

        return totalResponseTime/requestCount;

    }

}