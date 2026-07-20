package com.investmentai.ai.interceptor;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class AIAuditInterceptor {

    public void audit(String action,
                      String provider){

        log.info("""

                AI AUDIT

                Action : {}

                Provider : {}

                """,
                action,
                provider);

    }

}