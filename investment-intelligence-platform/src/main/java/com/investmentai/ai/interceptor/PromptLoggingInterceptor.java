package com.investmentai.ai.interceptor;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class PromptLoggingInterceptor {

    public void before(String provider,
                       String model,
                       String prompt){

        log.info("""
                
                AI REQUEST
                
                Provider : {}
                
                Model : {}
                
                Prompt Length : {}
                
                """,
                provider,
                model,
                prompt.length());

    }

}