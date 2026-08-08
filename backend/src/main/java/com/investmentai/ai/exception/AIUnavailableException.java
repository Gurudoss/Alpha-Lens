package com.investmentai.ai.exception;

public class AIUnavailableException extends AIException {

    public AIUnavailableException(String message) {
        super(message);
    }

    public AIUnavailableException(String message, Throwable cause) {
        super(message, cause);
    }

}