package com.investmentai.ai.security;

import org.springframework.stereotype.Component;

@Component
public class PromptSanitizer {

    private static final int MAX_PROMPT_LENGTH = 50_000;

    public String sanitize(String prompt) {

        if (prompt == null) {
            return "";
        }

        String sanitized = prompt
                .replace("\0", "")
                .replaceAll("\\p{Cntrl}", " ")
                .replaceAll("\\s+", " ")
                .trim();

        if (sanitized.length() > MAX_PROMPT_LENGTH) {
            sanitized = sanitized.substring(0, MAX_PROMPT_LENGTH);
        }

        return sanitized;
    }

}