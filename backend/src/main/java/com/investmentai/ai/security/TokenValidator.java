package com.investmentai.ai.security;

import com.investmentai.ai.config.AIProperties;
import com.investmentai.ai.exception.AIValidationException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component("aiProviderTokenValidator")
@RequiredArgsConstructor
public class TokenValidator {

    private final AIProperties properties;

    public void validate() {

        validateProvider(properties.getOpenai());

        validateProvider(properties.getGemini());

        validateProvider(properties.getClaude());

    }

    private void validateProvider(AIProperties.Provider provider) {

        if (!provider.isEnabled()) {
            return;
        }

        if (provider.getApiKey() == null ||
                provider.getApiKey().isBlank()) {

            throw new AIValidationException(
                    "Missing API Key."
            );

        }

        if (provider.getModel() == null ||
                provider.getModel().isBlank()) {

            throw new AIValidationException(
                    "Missing AI Model."
            );

        }

    }

}