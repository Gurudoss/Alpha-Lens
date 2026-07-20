package com.investmentai.ai.exception;

public class AIValidationException extends AIException {

    public AIValidationException(String message) {
        super(message);
    }

    public AIValidationException(String message, Throwable cause) {
        super(message, cause);
    }

}