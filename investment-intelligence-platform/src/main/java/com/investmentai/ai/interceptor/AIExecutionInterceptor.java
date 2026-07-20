package com.investmentai.ai.interceptor;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class AIExecutionInterceptor {

    public long start(){

        return System.currentTimeMillis();

    }

    public void end(long start){

        long time = System.currentTimeMillis()-start;

        log.info("AI Execution Time : {} ms",time);

    }

}