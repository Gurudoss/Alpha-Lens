package com.investmentai.ai.validator;

import org.springframework.stereotype.Component;

@Component("promptTokenValidator")
public class TokenValidator {

    private static final int MAX_PROMPT_CHARS = 10000;

    public boolean isAllowed(String prompt) {

        return prompt != null &&
                prompt.length() <= MAX_PROMPT_CHARS;

    }

}