package com.investmentai.ai.interceptor;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class TokenLoggingInterceptor {

    public void log(long promptTokens,
                    long completionTokens){

        log.info("""

                Prompt Tokens : {}

                Completion Tokens : {}

                Total Tokens : {}

                """,
                promptTokens,
                completionTokens,
                promptTokens + completionTokens);

    }

}