package com.investmentai.ai.validator;

import com.investmentai.ai.enums.AIModelType;
import org.springframework.stereotype.Component;

@Component
public class ModelValidator {

    public void validate(AIModelType model) {

        if (model == null) {
            throw new IllegalArgumentException("AI model cannot be null.");
        }

    }

}