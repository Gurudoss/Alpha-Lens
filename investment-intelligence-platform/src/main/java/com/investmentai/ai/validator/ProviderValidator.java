package com.investmentai.ai.validator;

import com.investmentai.ai.enums.AIProviderType;
import org.springframework.stereotype.Component;

@Component
public class ProviderValidator {

    public void validate(AIProviderType provider) {

        if (provider == null) {
            throw new IllegalArgumentException("AI provider cannot be null.");
        }

    }

}